const { z } = require("zod");
const { Testimonial } = require("../models");

const createSchema = z.object({
  name: z.string().min(2),
  rating: z.number().min(1).max(5),
  message: z.string().min(5),
});

async function list(req, res, next) {
  try {
    const rows = await Testimonial.findAll({
      limit: 50,
      order: [["created_at", "DESC"]],
    });

    return res.json({ ok: true, count: rows.length, testimonials: rows });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    // If rating comes as string from frontend, convert safely
    const body = { ...req.body };
    if (typeof body.rating === "string") body.rating = Number(body.rating);

    const data = createSchema.parse(body);

    const row = await Testimonial.create({
      name: data.name,
      rating: data.rating,
      message: data.message,
      status: "pending", // admin can approve later
    });

    return res.status(201).json({ ok: true, testimonial: row });
  } catch (err) {
    next(err);
  }
}

module.exports = { list, create };
