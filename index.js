const express = require('express');
const sequelize = require('./utils/db-connection');
const cors = require('cors');

require('./models/user'); //import model

const userRoutes = require('./routes/userRoutes'); //import route

const app = express();

//enable cors front->backend
app.use(cors());

app.use(express.json());

//server frontend files
app.use(express.static('public'));

app.use('/users', userRoutes);

//sync db & start server
sequelize.sync({ force: false}).then(() => {
    console.log("db synced");

    app.listen(3000, ()=>{
        console.log("Server running on http://localhost:3000");
    });
});