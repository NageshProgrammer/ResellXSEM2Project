const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// POST /api/auth/signup - Create a new user
router.post("/signup", async (req, res) => {
  const { email, password, name, dateofbirth, age, mobile } = req.body;

  try {
    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      email: email.toLowerCase(),
      password: hashedPassword,
      name,
      dateofbirth,
      age,
      mobile,
    });

    await user.save();

    res.status(201).json({
      user: { email: user.email, name: user.name },
      message: "User created successfully",
    });
  } catch (error) {
    console.error("Error in /signup:", error);
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
});

// POST /api/auth/login - Log in a user
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      user: { email: user.email, name: user.name },
      message: "Login successful",
    });
  } catch (error) {
    console.error("Error in /login:", error);
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
});

// GET /api/auth/profile/:email - Fetch user profile by email
router.get("/profile/:email", async (req, res) => {
  const email = req.params.email.toLowerCase();

  try {
    const user = await User.findOne({ email }).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log(`Profile fetched for ${email}. TicketsPurchased:`, user.ticketsPurchased);
    res.status(200).json(user);
  } catch (error) {
    console.error("Error in /profile:", error);
    res.status(500).json({ message: "Error fetching user profile", error: error.message });
  }
});

// PUT /api/auth/profile/:email - Update user profile by email
router.put("/profile/:email", async (req, res) => {
  const email = req.params.email.toLowerCase();
  const {
    name,
    dateofbirth,
    age,
    mobile,
    username,
    profilePhoto,
    address,
    bankDetails,
    ticketsSold,
    ticketsPurchased,
  } = req.body;

  try {
    const updateData = {
      name,
      dateofbirth,
      age,
      mobile,
      username,
      profilePhoto,
      address,
      bankDetails,
      ticketsSold,
      ticketsPurchased,
    };

    // Remove undefined fields to avoid overwriting with undefined
    Object.keys(updateData).forEach(
      (key) => updateData[key] === undefined && delete updateData[key]
    );

    const user = await User.findOneAndUpdate(
      { email },
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log(`Profile updated for ${email}. TicketsPurchased:`, user.ticketsPurchased);
    res.status(200).json(user);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Username already taken" });
    }
    console.error("Error in /profile PUT:", error);
    res.status(500).json({ message: "Error updating user profile", error: error.message });
  }
});

module.exports = router;