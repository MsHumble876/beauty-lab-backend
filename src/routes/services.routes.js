// src/routes/services.routes.js
const router = require("express").Router();
const servicesController = require("../controllers/services.controller");

router.get("/", servicesController.list);

module.exports = router;