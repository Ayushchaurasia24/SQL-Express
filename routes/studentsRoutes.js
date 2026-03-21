const express = require('express');
const router = express.Router();
const controller = require('../controller/studentController');

router.post('/', controller.createStudent);
router.get('/', controller.getStudents);

module.exports = router;