
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["Admin", "Member"],
    default: "Member"
  }
});

module.exports = mongoose.model("User", UserSchema);
