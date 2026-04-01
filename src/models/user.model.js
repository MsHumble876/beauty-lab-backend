// src/models/user.model.js
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

      // ✅ match DB column names
      full_name: { type: DataTypes.STRING(120), allowNull: false },
      email: { type: DataTypes.STRING(180), allowNull: false, unique: true },
      password_hash: { type: DataTypes.STRING(255), allowNull: false },

      // enum('admin') in DB
      role: { type: DataTypes.STRING(10), allowNull: false, defaultValue: "admin" },
    },
    {
      tableName: "users",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at", // if you added it; if not, set updatedAt: false
    }
  );

  return User;
};