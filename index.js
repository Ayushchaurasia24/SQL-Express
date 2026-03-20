const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

//sqwl connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Ayush@123',
    database: 'bus_booking'
})
db.connect((err) => {
    if(err) {
        console.log(err);
        return;
    }
    console.log("Connection created")

});

app.get("/" , (req,res)=>{
    res.send("Hello");
})

app.listen(3000, (err)=>{
    console.log("servver runs");
})