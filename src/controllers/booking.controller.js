const { z } = require("zod");
const { Booking, Service } = require("../models");
const {
  computeOutsideHoursFee,
  isAtLeast24HoursAhead,
} = require("../utils/bookingRules");
const { toMinutes, overlaps } = require("../utils/time");

// ✅ Format MySQL TIME "10:00:00" -> "10:00"
function toHHMM(timeValue) {
  if (!timeValue) return "";
  const s = String(timeValue);
  return s.length >= 5 ? s.slice(0, 5) : s;
}

// Validate incoming body
const createSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  serviceName: z.string().min(2, "Service is required"),
  date: z.string().min(10, "Date is required"), // YYYY-MM-DD
  time: z.string().min(4, "Time is required"), // HH:MM
  note: z.string().optional().nullable(),
});

async function create(req, res, next) {
  try {
    const data = createSchema.parse(req.body);

    // ✅ 24-hour rule
    if (!isAtLeast24HoursAhead(data.date, data.time)) {
      return res.status(400).json({
        ok: false,
        message: "Bookings must be made at least 24 hours in advance.",
      });
    }

    // ✅ Find service by name (from services table)
    const service = await Service.findOne({
      where: { name: data.serviceName, active: 1 },
      attributes: ["id", "name", "price_jmd", "duration_min"],
    });

    if (!service) {
      return res.status(400).json({ ok: false, message: "Service not found." });
    }

    const durationMin = service.duration_min;

    // ✅ Prevent overlapping bookings on the same day
    const requestedStart = toMinutes(data.time);

    const sameDay = await Booking.findAll({
      where: { booking_date: data.date },
      attributes: ["start_time", "duration_min", "status"],
    });

    const collides = sameDay.some((b) => {
      if (b.status === "cancelled") return false;
      const existingStart = toMinutes(toHHMM(b.start_time));
      return overlaps(requestedStart, durationMin, existingStart, b.duration_min);
    });

    if (collides) {
      return res.status(400).json({
        ok: false,
        message:
          "That time is already taken (it overlaps an existing appointment). Please choose another time.",
      });
    }

    // ✅ Outside-hours fee (8am–8pm)
    const outsideFee = computeOutsideHoursFee(data.time);

    const booking = await Booking.create({
      full_name: data.fullName,
      email: data.email,
      service_id: service.id,
      booking_date: data.date,
      start_time: data.time, // DB stores TIME as HH:MM:SS; we format on output
      duration_min: durationMin,
      note: data.note || null,
      outside_hours_fee_jmd: outsideFee,
      status: "pending",
    });

    return res.status(201).json({
      ok: true,
      booking: {
        id: booking.id,
        fullName: booking.full_name,
        email: booking.email,
        service: service.name,
        date: booking.booking_date,
        time: toHHMM(booking.start_time),
        durationMin,
        outsideFeeJmd: outsideFee,
        status: booking.status,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    const rows = await Booking.findAll({
      limit: 100,
      order: [["created_at", "DESC"]],
      include: [
        {
          model: Service,
          attributes: ["name", "price_jmd", "duration_min"],
        },
      ],
    });

    // ✅ Return clean JSON + format time
    const bookings = rows.map((b) => ({
      id: b.id,
      fullName: b.full_name,
      email: b.email,
      service_id: b.service_id,
      date: b.booking_date,
      time: toHHMM(b.start_time),
      duration_min: b.duration_min,
      note: b.note,
      outside_hours_fee_jmd: b.outside_hours_fee_jmd,
      status: b.status,
      created_at: b.created_at,
      updated_at: b.updated_at,
      service: b.Service
        ? {
            name: b.Service.name,
            price_jmd: b.Service.price_jmd,
            duration_min: b.Service.duration_min,
          }
        : null,
    }));

    return res.json({ ok: true, count: bookings.length, bookings });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);
    const b = await Booking.findByPk(id, {
      include: [
        {
          model: Service,
          attributes: ["name", "price_jmd", "duration_min"],
        },
      ],
    });

    if (!b) return res.status(404).json({ ok: false, message: "Not found" });

    return res.json({
      ok: true,
      booking: {
        id: b.id,
        fullName: b.full_name,
        email: b.email,
        service_id: b.service_id,
        date: b.booking_date,
        time: toHHMM(b.start_time),
        duration_min: b.duration_min,
        note: b.note,
        outside_hours_fee_jmd: b.outside_hours_fee_jmd,
        status: b.status,
        created_at: b.created_at,
        updated_at: b.updated_at,
        service: b.Service
          ? {
              name: b.Service.name,
              price_jmd: b.Service.price_jmd,
              duration_min: b.Service.duration_min,
            }
          : null,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    const row = await Booking.findByPk(id);
    if (!row) return res.status(404).json({ ok: false, message: "Not found" });

    await row.destroy();
    return res.json({ ok: true, message: "Booking deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = { create, list, getOne, remove };