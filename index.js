const express = require("express");
const app = express();
const ejs = require("ejs");
require("dotenv").config();
const PORT = process.env.PORT;
const mongoose = require("mongoose");
const adminRoute = require("./routes/admin.route")

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", adminRoute)

const URI = process.env.MONGODB_URI;

mongoose
  .connect(URI)
  .then(() => {
    console.log("Database yaf connect");
  })
  .catch((error) => {
    console.log("Database yaf refuse to connect");
    console.log(error);
  });

const url = [
  {
    firstname: "David",
    lastname: "SQI",
    age: 20,
  },
  {
    firstname: "Moses",
    lastname: "SQI",
    age: 22,
  },
  {
    firstname: "Michael",
    lastname: "SQI",
    age: 25,
  },
];

const allStudents = [];


app.listen(PORT, (err) => {
  if (err) {
    console.log("There is an error" + err);
  } else {
    console.log(`Server is running on Port ${PORT}`);
  }
});
