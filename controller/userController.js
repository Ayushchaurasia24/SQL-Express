const User = require('../models/user');

// CREATE
exports.createUser = async (req, res) => {
    const user = await User.create(req.body);
    res.json(user);
};

// READ
exports.getUsers = async (req, res) => {
    const users = await User.findAll();
    res.json(users);
};