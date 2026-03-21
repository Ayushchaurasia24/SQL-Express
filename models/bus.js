const {DataTypes} = require('sequelize');
const sequelize = require('../utils/db-connection');

const Bus = sequelize.define('buses', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    busName: {
        type: DataTypes.STRING
    },
    totalSeats: {
        type: DataTypes.INTEGER
    },
    availableSeats: {
        type: DataTypes.INTEGER
    }
});
module.exports = Bus;