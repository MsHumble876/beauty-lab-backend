module.exports = (sequelize, DataTypes) => {
  const RewardStat = sequelize.define(
    "RewardStat",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      email: { type: DataTypes.STRING(180), allowNull: false, unique: true },
      completed_count: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      free_credits: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    },
    {
      tableName: "reward_stats",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return RewardStat;
};