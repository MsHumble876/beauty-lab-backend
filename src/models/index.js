// src/models/index.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

// Models
const Service = require("./service.model")(sequelize, DataTypes);
const Booking = require("./booking.model")(sequelize, DataTypes);
const Testimonial = require("./testimonial.model")(sequelize, DataTypes);

// ✅ ADD THESE (make sure these files exist)
const User = require("./user.model")(sequelize, DataTypes);
const RewardStat = require("./rewardStat.model")(sequelize, DataTypes);
const ContactMessage = require("./contactMessage.model")(sequelize, DataTypes);

// Relationships
Service.hasMany(Booking, { foreignKey: "service_id" });
Booking.belongsTo(Service, { foreignKey: "service_id" });

// Optional: if testimonials table has booking_id
Booking.hasMany(Testimonial, { foreignKey: "booking_id" });
Testimonial.belongsTo(Booking, { foreignKey: "booking_id" });

module.exports = {
  sequelize,
  Service,
  Booking,
  Testimonial,

  // ✅ export these so controllers can use them
  User,
  RewardStat,
  ContactMessage,
};