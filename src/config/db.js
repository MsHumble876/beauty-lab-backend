const { Sequelize } = require("sequelize");
const { env } = require("./env");

const sequelize = new Sequelize(
  env.DB_NAME,
  env.DB_USER,
  env.DB_PASS,
  {
    host: env.DB_HOST,
    port: env.DB_PORT,
    dialect: "mysql",
    logging: false, // change to console.log if you want to see SQL
  }
);

async function testDbConnection() {
  await sequelize.authenticate();
  console.log("✅ Database connected");
}

module.exports = { sequelize, testDbConnection };
