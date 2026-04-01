const { toMinutes } = require("../utils/time");

const OPEN_MIN = 8 * 60;      // 08:00
const CLOSE_MIN = 20 * 60;    // 20:00
const OUTSIDE_FEE_JMD = 2000;

const MAX_BOOKINGS_PER_DAY = 5;
const MIN_NOTICE_MINUTES = 24 * 60; // 24 hours

const SERVICE_DURATIONS = {
  "Soft Glam": 60,
  "Full Glam": 90,
  "Bridal Glam": 120,
  "Carnival Beat": 90,
  "Graduation Glam": 60,
  "Other Glams (Fantasy / Character)": 150,
};

function getDurationMin(serviceName) {
  return SERVICE_DURATIONS[serviceName] || 60;
}

function getCurrentMonthMinMax() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();

  const min = new Date(y, m, 1);
  const max = new Date(y, m + 1, 0);

  const minDate = min.toISOString().slice(0, 10);
  const maxDate = max.toISOString().slice(0, 10);

  return { minDate, maxDate };
}

function isWithinCurrentMonth(dateStr) {
  const { minDate, maxDate } = getCurrentMonthMinMax();
  return dateStr >= minDate && dateStr <= maxDate;
}

function isAtLeast24HoursAway(dateStr, timeStr) {
  const now = new Date();
  const booking = new Date(`${dateStr}T${timeStr}:00`);
  const diffMin = (booking - now) / 60000;
  return diffMin >= MIN_NOTICE_MINUTES;
}

function overlaps(startA, durA, startB, durB) {
  const endA = startA + durA;
  const endB = startB + durB;
  return startA < endB && startB < endA;
}

function evaluate(request, existingBookings) {
  const { date, time, service } = request;
  const durationMin = getDurationMin(service);
  const start = toMinutes(time);

  // current month only
  if (!isWithinCurrentMonth(date)) {
    return { ok: false, message: "Bookings are allowed for the current month only.", feeJmd: 0 };
  }

  // 24h notice
  if (!isAtLeast24HoursAway(date, time)) {
    return { ok: false, message: "Bookings must be made at least 24 hours in advance.", feeJmd: 0 };
  }

  // daily limit
  const dayBookings = existingBookings.filter((b) => b.date === date);
  if (dayBookings.length >= MAX_BOOKINGS_PER_DAY) {
    return { ok: false, message: "This day is fully booked. Please choose another date.", feeJmd: 0 };
  }

  // opening hours rule (strict: disallow outside hours)
  const end = start + durationMin;
  if (start < OPEN_MIN || end > CLOSE_MIN) {
    return {
      ok: false,
      message: "Selected time is outside opening hours (8:00 AM – 8:00 PM).",
      feeJmd: OUTSIDE_FEE_JMD,
    };
  }

  // overlap block (your “8am blocks 8:30” requirement)
  for (const b of dayBookings) {
    const bStart = toMinutes(b.startTime);
    if (overlaps(start, durationMin, bStart, b.durationMin)) {
      return { ok: false, message: "That time overlaps an existing booking. Choose another time.", feeJmd: 0 };
    }
  }

  return { ok: true, message: "Time is available.", feeJmd: 0, durationMin };
}

module.exports = {
  OPEN_MIN,
  CLOSE_MIN,
  OUTSIDE_FEE_JMD,
  MAX_BOOKINGS_PER_DAY,
  getCurrentMonthMinMax,
  getDurationMin,
  evaluate,
};
