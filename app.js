const express = require("express");
const app = express();
const { sequelize } = require("./models");

app.use(express.json());

const routes = require("./routes/userPostRoutes");
app.use("/api", routes);

sequelize.sync().then(() => {
  console.log("DB Connected");
  app.listen(3000, () => console.log("Server running"));
});