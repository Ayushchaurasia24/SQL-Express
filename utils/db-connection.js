const { Sequelize } = require('sequelize');

//FIRST create sequelize instance
const sequelize = new Sequelize('appointment_booking', 'root', 'Ayush@123', {
    host: 'localhost',
    dialect: 'mysql'
});

//check connection
(async () => {
    try {
        await sequelize.authenticate();
        console.log("Connected to Appointment_booking DB");
    } catch (error) {
        console.error("Connection failed:", error);
    }
})();
module.exports = sequelize;