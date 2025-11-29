// backend/models/Ticket.js
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: ["concert", "sports", "theatre", "train", "movies"],
    },
    event: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    ticketImage: {
      type: String,
      required: true,
    },
    qrCode: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      match: [/.+\@.+\..+/, "Please enter a valid email address"],
    },
    soldBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    termsAccepted: {
      type: Boolean,
      required: true,
      default: false,
    },
    status: {
      type: String,
      enum: ["sold", "under-verification", "verified", "not_verified"],
      default: "under-verification",
    },
  },
  { timestamps: true, collection: "tickets" }
);

module.exports = mongoose.model("Ticket", ticketSchema);