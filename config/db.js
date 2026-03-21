const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("bus_booking", "root", "Ayush@123", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;