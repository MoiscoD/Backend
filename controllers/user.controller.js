const express = require("express");
const app = express();
const userModel = require("../models/user.model")

const signUp = (req,res) =>{
    res.render("signup");
}

const landingPage = (req, res) =>{
       // response.send("<h1>Hello Student</h1>");
//   response.send(url)
// console.log(__dirname)

  res.render(`index`);
}

const userDashboard = (req,res)=>{
     res.render("dashboard", { name: "Petertechy", gender: "male", allStudents });
}

const registerUser = (req, res) =>{
    // allStudents.push(req.body)
      console.log(req.body);
      let form = new userModel(req.body);
      form
        .save()
        .then(() => {
          console.log("User saved in db");
        })
        .catch((error) => {
          console.log(error);
        });
      // console.log(allStudents)
      // res.send("User successfully Register")
      // res.redirect("dashboard")
}
//All user
const allUser  = (req, res) =>{
     userModel
        .find()
        .then((Users) => {
          console.log(Users);
          // res.send("I receive it")
          res.render("allUser", { allUser: Users });
        })
        .catch((error) => {
          console.log(error);
          res.status(500).send("Error fetching users");
        });
}


//edit user
const editUser = (req, res) =>{
    const userId = req.params.id;
    
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).send("Invalid user id");
      }
    
      userModel
        .findById(userId)
        .then((user) => {
          res.render("editUser", { user });
          console.log(user);
        })
        .catch((error) => {
          console.log("There is an error");
          console.log(error);
          res.status(500).send("Error loading user");
        });
}

module.exports = {registerUser, allUser, signUp, userDashboard, editUser, landingPage}