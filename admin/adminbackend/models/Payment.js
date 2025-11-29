// admin/models/Payment.js
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    userEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    },
    purchasedTicketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PurchasedTicket",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: [0, "Amount cannot be negative"],
    },
    paymentMode: {
      type: String,
      required: true,
      enum: ["UPI", "Card"],
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "Verified"],
      default: "Pending",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "payments", timestamps: true }
);

paymentSchema.index({ userEmail: 1, createdAt: -1 });

module.exports = mongoose.model("Payment", paymentSchema);