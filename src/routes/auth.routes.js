const router = require("express").Router();
const { register, login, me } = require("../controllers/auth.controller");
const requireAuth = require("../middleware/requireAuth");

// Public
router.post("/register", register);
router.post("/login", login);

// Protected
router.get("/me", requireAuth, me);

module.exports = router;
