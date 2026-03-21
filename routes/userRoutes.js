const express = require('express');
const router = express.Router();
const controller = require('../controller/userController');

// POST → create user
router.post('/', controller.createUser);

// GET → fetch users
router.get('/', controller.getUsers);

// DELETE → delete user
router.delete('/:id', controller.deleteUser);

module.exports = router;