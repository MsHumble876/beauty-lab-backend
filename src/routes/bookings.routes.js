const router = require("express").Router();
const bookingController = require("../controllers/booking.controller");

// Create booking
router.post("/", bookingController.create);

// Admin
router.get("/", bookingController.list);
router.get("/:id", bookingController.getOne);
router.delete("/:id", bookingController.remove);

module.exports = router;