const sequelize = require("../config/db");
const User = require("./user");
const Post = require("./post");

// Association
User.hasMany(Post);
Post.belongsTo(User);

module.exports = {
  sequelize,
  User,
  Post,
};