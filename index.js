const express = require("express");
const app = express();
const ejs = require("ejs");
require("dotenv").config();
const PORT = process.env.PORT;
const mongoose = require("mongoose");
const adminRoute = require("./routes/admin.route")
<<<<<<< HEAD

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", adminRoute)
=======
const userRoute = require("./routes/user.route")

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/admin", adminRoute)
app.use("/user", userRoute)
>>>>>>> c852505f961d5f9b107d344703248d8e61897c89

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

<<<<<<< HEAD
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


=======
const allStudents = [];

>>>>>>> c852505f961d5f9b107d344703248d8e61897c89
app.listen(PORT, (err) => {
  if (err) {
    console.log("There is an error" + err);
  } else {
    console.log(`Server is running on Port ${PORT}`);
  }
});
