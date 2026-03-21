const User = require('../models/user');


// ================= CREATE USER =================
exports.createUser = async (req, res) => {
    try {
        // Create new user using request body
        const user = await User.create(req.body);

        // Send response
        res.json(user);

    } catch (err) {
        res.status(500).json(err);
    }
};


// ================= GET USERS =================
exports.getUsers = async (req, res) => {
    try {
        // Fetch all users
        const users = await User.findAll();

        res.json(users);

    } catch (err) {
        res.status(500).json(err);
    }
};


// ================= DELETE USER =================
exports.deleteUser = async (req, res) => {
    try {
        // Get id from URL
        const id = req.params.id;

        // Delete user
        await User.destroy({
            where: { id: id }
        });

        res.json({ message: "User deleted" });

    } catch (err) {
        res.status(500).json(err);
    }
};