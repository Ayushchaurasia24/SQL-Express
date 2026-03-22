const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("expense_tracker", "root", "Ayush@123", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;