const app = require("./app");
const env = require("./config/env");
const { testDbConnection } = require("./config/db");

(async () => {
  try {
    await testDbConnection();

    const port = env.PORT || 5000;
app.listen(port, () => {
  console.log(`✅ API running on http://localhost:${port}`);
});

  } catch (err) {
    console.error("❌ Server failed to start:", err);
    process.exit(1);
  }
})();
