require("dotenv").config(); // LOAD ENV FIRST

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const hpp = require("hpp");
const xss = require("xss-clean");

const env = require("./config/env");

// Routes
const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const bookingsRoutes = require("./routes/bookings.routes");
const contactRoutes = require("./routes/contact.routes");
const testimonialsRoutes = require("./routes/testimonials.routes");
const servicesRoutes = require("./routes/services.routes");
const adminRoutes = require("./routes/admin.routes");

// Error middleware
const errorHandler = require("./middleware/error");

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(hpp());
app.use(xss());
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
  })
);

app.get("/", (req, res) => {
  res.json({
    ok: true,
    name: "Beauty Lab API",
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, message: "Route not found" });
});

app.use(errorHandler);

module.exports = app;