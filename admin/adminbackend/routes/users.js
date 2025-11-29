// routes/users.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// Define the route
router.get("/", getUsers); // Maps to /api/users

module.exports = router;