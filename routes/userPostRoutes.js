const express = require("express");
const router = express.Router();
const controller = require("../controllers/userPostController");

router.post("/create", controller.createUserWithPosts);
router.get("/all", controller.getUsersWithPosts);

module.exports = router;