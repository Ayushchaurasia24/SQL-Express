const Students = require('../models/students');

// CREATE student
exports.createStudent = async (req, res) => {
    try {
        const data = await Students.create(req.body);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET all students
exports.getStudents = async (req, res) => {
    const data = await Students.findAll();
    res.json(data);
};