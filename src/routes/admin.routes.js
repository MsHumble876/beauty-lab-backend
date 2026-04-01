const router = require("express").Router();
const adminCtrl = require("../controllers/admin.controller");
const { requireAuth } = require("../middleware/auth");

// Only require login (you already created admin user)
router.get("/rewards", requireAuth, adminCtrl.getRewardStats);

router.patch(
  "/bookings/:id/complete",
  requireAuth,
  adminCtrl.markCompleted
);

module.exports = router;