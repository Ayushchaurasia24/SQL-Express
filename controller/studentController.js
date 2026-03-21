const Students = require('../models/students');

// CREATE student
exports.createStudent = async (req, res) => {
    try {
        const student = await Students.create(req.body);
        res.json(student);
    } catch (err) {
        res.status(500).json(err);
    }
};

// read all
exports.getAllStudents = async (req, res) => {
    try{
        const student = await Students.findAll();
        res.json(student);
    } catch(err){
        res.status(500).json(err);
    }
};

//read by id
exports.getStudentById = async (req,res) => {
    try{
        const id = req.params.id;

        const student = await Students.findByPk(id);

        if(!student){
            return res.status(404).json({message: "Student not found"});
        }

        res.json(student);
    } catch(err){
        res.status(500).json(err);
    }
};

//update
exports.updateStudent = async (req,res) => {
    try{
        const id = req.params.id;

        const updated = await Students.update(req.body, {
            where: { id: id }
        });

        res.json({
            message: "Student updated successfully",
            updated
        });
    } catch(err) {
        res.status(500).json(err);
    }
};


//delete
exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id;

        await Students.destroy({where: {id: id}});
        res.json({message: "Student deleted"});
    } catch(err) {
        res.status(500).json(err);
    }
};