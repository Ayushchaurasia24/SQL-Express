const express = require('express');
const sequelize = require('./utils/db-connection');
const studentRoutes = require('./routes/studentsRoutes');

// import model
require('./models/students');

const app = express();
app.use(express.json());

// routes
app.use('/students', studentRoutes);

// start server AFTER DB sync
sequelize.sync({ force: false }).then(() => {
    console.log("Tables created");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}).catch(err => console.log(err));