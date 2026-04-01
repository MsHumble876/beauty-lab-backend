const router = require("express").Router();
const testimonialsController = require("../controllers/testimonials.controller");

router.get("/", testimonialsController.list);
router.post("/", testimonialsController.create);

module.exports = router;