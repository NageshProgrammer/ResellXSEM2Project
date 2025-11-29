// models/Users.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["admin", "user"], default: "user" },
  contact: String,
  address: String,
  createdAt: { type: Date, default: Date.now },
});

// Prevent model overwrite during development
module.exports = mongoose.models.User || mongoose.model("User", userSchema);