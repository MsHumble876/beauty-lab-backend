// src/models/booking.model.js
module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define(
    "Booking",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

      full_name: { type: DataTypes.STRING(120), allowNull: false },
      email: { type: DataTypes.STRING(160), allowNull: false },

      service_id: { type: DataTypes.INTEGER, allowNull: false },

      booking_date: { type: DataTypes.DATEONLY, allowNull: false },
      start_time: { type: DataTypes.STRING(5), allowNull: false }, // "HH:MM"
      duration_min: { type: DataTypes.INTEGER, allowNull: false },

      note: { type: DataTypes.TEXT, allowNull: true },

      outside_hours_fee_jmd: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },

      status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "pending",
      },
    },
    {
      tableName: "bookings",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      underscored: true,
    }
  );

  return Booking;
};