const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Ayush@123",
    database:"bus_booking",
    waitForConnections: true
});

app.get("/", (req,res)=>{
    res.send("api runing");
});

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

//update user
app.put("/users/:id", (req,res)=>{
    const userId = req.params.id;
    const {name, email} = req.body;

    const sql = "update users set name = ?, email = ? where id = ?";

    db.query(sql, [name,email,userId], (err, result) =>{
        if(err){
            console.error("update err", err);
            return res.status(500).send("database err");
        }

        if(result.affectedRows === 0){
            return res.status(404).send("user not found");
        }

        console.log("user epdated:", userId);
        res.send("user updated succesfulyy");
    });
});

//delete users
app.delete("/users/:id", (req,res) =>{
    const userId = req.params.id;

    const sql = "delete from users where id = ?";

    db.query(sql, [userId] , (err, result)=>{
        if(err){
            console.error("delete err", err);
            return res.status(500).send("database err");
        }
        if (result.affectedRows === 0) {
              return res.status(404).send("User not found");
        }
        
        console.log("user deleted", userId);
        res.send("user deleted successfully");
    });
});

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`server runs at port ${PORT}`);
});