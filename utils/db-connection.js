const { Sequelize } = require('sequelize');

// create connection
const sequelize = new Sequelize('testdb', 'root', 'Ayush@123', {
    host: 'localhost',
    dialect: 'mysql'
});

// check connection
(async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Unable to connect:", error);
    }
})();

module.exports = sequelize;