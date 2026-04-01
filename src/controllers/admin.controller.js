const { Booking, RewardStat } = require("../models");

exports.getRewardStats = async (req, res) => {
  try {
    const stats = await RewardStat.findAll();

    return res.json({
      ok: true,
      users: stats.map(u => ({
        email: u.email,
        completed: u.completed_count,
        freeCredits: u.free_credits,
        eligible: u.completed_count >= 10
      }))
    });

  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};


exports.markCompleted = async (req, res) => {
  try {
    const id = req.params.id;

    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ ok: false, message: "Booking not found" });
    }

    booking.status = "completed";
    await booking.save();

    let stat = await RewardStat.findOne({ where: { email: booking.email } });

    if (!stat) {
      stat = await RewardStat.create({
        email: booking.email,
        completed_count: 1,
        free_credits: 0,
      });
    } else {
      stat.completed_count += 1;

      if (stat.completed_count % 10 === 0) {
        stat.free_credits += 1;
      }

      await stat.save();
    }

    return res.json({ ok: true });

  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};