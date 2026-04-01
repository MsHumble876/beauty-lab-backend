// src/config/env.js
require("dotenv").config();

const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT || 5000),

  // Database
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: Number(process.env.DB_PORT || 3306),
  DB_NAME: process.env.DB_NAME || "beauty_lab",
  DB_USER: process.env.DB_USER || "root",
  DB_PASS: process.env.DB_PASS || "1998October$",

  // Security
  JWT_SECRET: process.env.JWT_SECRET || "dev_secret_change_me",
  

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:4200",
};

module.exports = { env };
