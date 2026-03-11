require("dotenv").config();
const express = require("express");
const cors = require("cors");
const ejs = require("ejs");
const path = require("path");

const app = express();

app.use(cors());

const dbConnection = require("./app/config/db");
dbConnection();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const adminRoute = require("./app/routes/adminRoute");
app.use("/admin", adminRoute);

const customerRoute = require("./app/routes/customerRoute");
app.use("/", customerRoute);

const port = process.env.PORT || 3002;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
