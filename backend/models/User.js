// backend/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    name: {
      type: String,
      trim: true,
    },
    dateofbirth: {
      type: Date,
    },
    age: {
      type: Number,
      min: [0, "Age cannot be negative"],
    },
    mobile: {
      type: String,
      trim: true,
      match: [/^\d{10}$/, "Please enter a valid 10-digit mobile number"],
    },
    username: {
      type: String,
      unique: true,
      trim: true,
      sparse: true,
    },
    profilePhoto: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    bankDetails: {
      accountHolder: { type: String, trim: true },
      accountNumber: { type: String, trim: true },
      ifscCode: { type: String, trim: true },
    },
    ticketsSold: [
      {
        event: { type: String },
        price: { type: Number },
        category: { type: String },
        imageUrl: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    ticketsPurchased: [
      {
        event: { type: String },
        price: { type: Number },
        category: { type: String },
        imageUrl: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);