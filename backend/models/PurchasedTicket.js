// backend/models/PurchasedTicket.js
const mongoose = require("mongoose");

const PurchasedTicketSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    contact: {
      type: String,
      required: true,
      trim: true,
      match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"],
    },
    address: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
      index: true,
    },
    paymentMode: {
      type: String,
      required: true,
      enum: ["UPI", "Card"],
    },
    ticketDesc: { type: String, required: true, trim: true },
    ticketPrice: { type: Number, required: true, min: [0, "Price cannot be negative"] },
    category: { type: String, required: true, trim: true },
    img: { type: String, required: true, trim: true },
    purchaseDate: { type: Date, default: Date.now },
  },
  { collection: "purchased_ticket", timestamps: true }
);

PurchasedTicketSchema.index({ purchaseDate: -1 });

module.exports = mongoose.model("PurchasedTicket", PurchasedTicketSchema);