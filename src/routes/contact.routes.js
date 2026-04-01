const router = require("express").Router();
const contactController = require("../controllers/contact.controller");

// Send contact message
router.post("/", contactController.send);

module.exports = router;
