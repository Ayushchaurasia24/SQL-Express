const express = require('express');
const router = express.Router();
const controller = require('../controller/userController');

router.post('/', controller.createUser);
router.get('/', controller.getUsers);

module.exports = router;