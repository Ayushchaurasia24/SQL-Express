const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentCourseController");

router.post("/create", controller.createStudentWithCourses);
router.get("/all", controller.getStudents);

module.exports = router;