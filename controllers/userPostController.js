
const { User, Post } = require("../models");

exports.createUserWithPosts = async (req, res) => {
  try {
    const { name, posts } = req.body;

    const user = await User.create(
      {
        name,
        Posts: posts,
      },
      {
        include: [Post],
      }
    );

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUsersWithPosts = async (req, res) => {
  try {
    const users = await User.findAll({
      include: [Post],
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};