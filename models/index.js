const sequelize = require("../config/db");

const User = require("./user");
const Bus = require("./bus");
const Booking = require("./booking");

// Associations
User.hasMany(Booking, { foreignKey: "userId" });
Booking.belongsTo(User, { foreignKey: "userId" });

Bus.hasMany(Booking, { foreignKey: "busId" });
Booking.belongsTo(Bus, { foreignKey: "busId" });

module.exports = {
  sequelize,
  User,
  Bus,
  Booking,
};