const express = require("express");
const app = express();
const { sequelize } = require("./models");

app.use(express.json());

const routes = require("./routes/studentCourseRoutes");
app.use("/api", routes);

sequelize.sync({ alter: true }).then(() => {
  console.log("DB connected");
  app.listen(3000, () => console.log("Server running"));
});