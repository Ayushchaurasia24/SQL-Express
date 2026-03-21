const { Student, Course } = require("../models");

exports.createStudentWithCourses = async (req, res) => {
  try {
    const { name, courses } = req.body;

    const student = await Student.create({ name });

    const createdCourses = await Course.bulkCreate(courses);

    await student.addCourses(createdCourses);

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.findAll({
      include: Course,
    });

    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};