// admin/models/Underverification.js
const mongoose = require("mongoose");

const underVerificationSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    event: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    name: { type: String, required: true },
    contact: { type: String, required: true },
    address: { type: String, required: true },
    email: { type: String, required: true },
    ticketImage: { type: String },
    qrCode: { type: String },
    status: {
      type: String,
      enum: ["sold", "under-verification", "verified", "not_verified"],
      default: "under-verification",
    },
    createdAt: { type: Date, default: Date.now },
    soldBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    termsAccepted: { type: Boolean },
  },
  {
    collection: "tickets",
  }
);

module.exports = mongoose.model("UnderVerification", underVerificationSchema);