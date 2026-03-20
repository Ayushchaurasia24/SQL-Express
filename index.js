const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Ayush@123",
    database:"bus_booking",
    waitForConnections: true,
});

app.get("/", (req,res)=>{
    res.send("bus booking api runing");
});


//USERS API

//insert users
app.post("/users", (req,res)=>{
    const {name, email} = req.body;

    const sql = "Insert into users (name, email) values (?, ?)";

    db.query(sql, [name,email], (err, result)=>{
        if(err){
            console.error("insertion err", err);
            return res.status(500).send("db err");
        }

        console.log("User inserted :", result.insertId);
        res.send({message: "user created", id: result.insertId});
    });
});

// //update user
// app.put("/users/:id", (req,res)=>{
//     const userId = req.params.id;
//     const {name, email} = req.body;

//     const sql = "update users set name = ?, email = ? where id = ?";

//     db.query(sql, [name,email,userId], (err, result) =>{
//         if(err){
//             console.error("update err", err);
//             return res.status(500).send("database err");
//         }

//         if(result.affectedRows === 0){
//             return res.status(404).send("user not found");
//         }

//         console.log("user epdated:", userId);
//         res.send("user updated succesfulyy");
//     });
// });

// //delete users
// app.delete("/users/:id", (req,res) =>{
//     const userId = req.params.id;

//     const sql = "delete from users where id = ?";

//     db.query(sql, [userId] , (err, result)=>{
//         if(err){
//             console.error("delete err", err);
//             return res.status(500).send("database err");
//         }
//         if (result.affectedRows === 0) {
//               return res.status(404).send("User not found");
//         }
        
//         console.log("user deleted", userId);
//         res.send("user deleted successfully");
//     });
// });


//get all users
app.get("/users", (req,res) =>{
    const sql = "SELECT * FROM Users";

    db.query(sql, (err, result) =>{
        if(err){
            console.error("fetch users error: ", err);
            return res.status(500).send("dbb err");
        }

        console.log("user fetched");
        res.json(result);
    });
});

//BUS APIs

//Add bus
app.post("/buses", (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;

  const sql = "INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)";

  db.query(sql, [busNumber, totalSeats, availableSeats], (err, result)=>{
    if(err){
        console.error("insert bus err", err);
        return res.status(500).send("db err");
    }

    console.log("bus added:" ,result.insertId);
    res.send("bus added successfully");
  });
});

//get buses by available seats
app.get("/buses/available/:seats", (req,res)=>{
    const seats = req.params.seats;

    const sql = "SELECT * FROM Buses WHERE availableSeats > ?";

    db.query(sql, [seats], (err, result)=>{
        if(err){
            console.error("fetch bus err", err);
            return res.status(500).send("db err");
        }

        console.log(`bus with seats > ${seats}`);
        res.json(result);
    });
});



const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`server runs at port ${PORT}`);
});