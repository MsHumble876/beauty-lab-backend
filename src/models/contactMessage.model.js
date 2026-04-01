const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ContactMessage = sequelize.define(
    "ContactMessage",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(120), allowNull: false },
      email: { type: DataTypes.STRING(180), allowNull: false },
      subject: { type: DataTypes.STRING(160), allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
    },
    {
      tableName: "contact_messages",
      timestamps: true,
      underscored: true,
    }
  );

  return ContactMessage;
};
