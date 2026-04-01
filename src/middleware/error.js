module.exports = (err, req, res, next) => {
  console.error("❌ API ERROR:", err);

  const status = err.statusCode || err.status || 500;

  // Zod validation errors
  if (err.name === "ZodError") {
    return res.status(400).json({
      ok: false,
      message: "Validation error",
      details: err.errors,
    });
  }

  return res.status(status).json({
    ok: false,
    message: err.message || "Server error",
  });
};
