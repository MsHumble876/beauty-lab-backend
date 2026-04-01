// src/controllers/services.controller.js
const { Service } = require("../models");

async function list(req, res, next) {
  try {
    const rows = await Service.findAll({
      where: { active: 1 },
      attributes: ["id", "name", "price_jmd", "duration_min"],
      order: [["name", "ASC"]],
    });

    return res.json({ ok: true, count: rows.length, services: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { list };