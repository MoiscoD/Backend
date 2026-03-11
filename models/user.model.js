//User Schema
const mongoose = require("mongoose");
const userSchema = mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  password: { type: String, required: true },
});

//user Model
const userModel = mongoose.model("users", userSchema);
module.exports = userModel