const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const Payment = sequelize.define('payments', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    bookingId: DataTypes.INTEGER,
    amount: DataTypes.FLOAT,
    status: DataTypes.STRING
});

module.exports = Payment;