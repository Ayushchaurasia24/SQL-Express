const sequelize = require('../config/db');
const Student = require('./student');
const Course = require('./course');

//many to many
Student.belongsToMany(Course, {through: "StudentCourses"});
Course.belongsToMany(Student, {through: "StudentCourses"});

module.exports = { sequelize, Student, Course};