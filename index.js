const express = require('express');
const sequelize = require('./utils/db-connection');

// Import models -> table creation
require('./models/user');
require('./models/bus');
require('./models/booking');
require('./models/payment');

// Import routes
const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');

//IMPORT models again for seeding
const User = require('./models/user');
const Bus = require('./models/bus');


//APP SETUP 
const app = express();
app.use(express.json());

app.use('/users', userRoutes);
app.use('/buses', busRoutes);


//SEED FUNCTION
const seedData = async () => {
    await User.bulkCreate([
        { name: "Ayush", email: "ayush@gmail.com" },
        { name: "Rahul", email: "rahul@gmail.com" },
        { name: "Amit", email: "amit@gmail.com" }
    ]);

    await Bus.bulkCreate([
        { busName: "Volvo", totalSeats: 50, availableSeats: 20 },
        { busName: "Sleeper", totalSeats: 40, availableSeats: 8 }
    ]);

    console.log("Sample data inserted");
};


//START SERVER
sequelize.sync({ force: true }).then(async () => {

    console.log("Database synced");

    // CALL SEED FUNCTION HERE
    await seedData();

    app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });

}).catch(err => console.log(err));