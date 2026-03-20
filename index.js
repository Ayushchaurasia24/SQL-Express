const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Ayush@123",
    database: "student_db",
    waitForConnections: true,
});

app.get("/", (req,res)=>{
    res.send("student api runing");
});


//CREATE STUDENT
app.post("/students", (req,res)=>{
    const {name, email, age} = req.body;

    const sql = "INSERT INTO students (name, email, age) VALUES (?, ?, ?)";

    db.query(sql, [name,email,age], (err, result)=>{
        if(err){
            console.error("Insert Error:", err);
            return res.status(500).send("Error inserting student");
        }

        console.log("Student Inserted:", result.insertId);
        res.send("Student added successfully");
    });
});

//get all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) {
      console.error("❌ Fetch Error:", err);
      return res.status(500).send("Error fetching students");
    }

    res.json(result);
  });
});

//get student by id
app.get("/students/:id", (req,res)=>{
    const id = req.params.id;

    db.query("SELECT * FROM students WHERE id = ?", [id], (err, result) =>{
        if(err){
            console.error("fetch by id err:", err);
            return res.status(500).send("err");
        }
        if (result.length === 0) {
            return res.status(404).send("Student not found");
        }

    res.json(result[0]);
    });
});

//update student
app.put("/students/:id", (req,res)=>{
    const id = req.params.id;
    const {name,email,age} = req.body;

    const sql = "UPDATE students SET name=?, email=?, age=? WHERE id=?";

    db.query(sql, [name,email,age,id], (err, result)=>{
        if(err){
            console.error("update err:", err);
            return res.status(500).send("err updating stud");
        }
        if(result.affectedRows === 0){
            return res.status(404).send("Student not found");
        }

        console.log("Student updated:", id);
        res.send("student updated successfully");
    });
});

//delete student
app.delete("/students/:id", (req,res)=>{
    const id = req.params.id;

    db.query("DELETE FROM students WHERE id=?", [id], (err,result)=>{
        if(err){
            console.error("delete err:", err);
            return res.status(500).send("err deleting student");
        }
        if(result.affectedRows === 0){
            return res.status(404).send("student not found");
        }

        console.log("student del:", id);
        res.send("stud deleted ");
    });
});


const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`server runs at port ${PORT}`);
});