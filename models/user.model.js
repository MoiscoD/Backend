<<<<<<< HEAD
//User Schema
const mongoose = require("mongoose");
=======
const mongoose = require("mongoose");

//User Schema
>>>>>>> c852505f961d5f9b107d344703248d8e61897c89
const userSchema = mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  password: { type: String, required: true },
});

<<<<<<< HEAD
//user Model
const userModel = mongoose.model("users", userSchema);
module.exports = userModel
=======
//User Model
const userModel = mongoose.model("users", userSchema);

module.exports =  userModel
>>>>>>> c852505f961d5f9b107d344703248d8e61897c89
