// backend/routes/payment.js
const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

// POST /api/payments - Create a new payment record
router.post("/", async (req, res) => {
  try {
    const paymentData = req.body;
    const payment = new Payment(paymentData);
    const savedPayment = await payment.save();
    res.status(201).json({
      message: "Payment recorded successfully",
      payment: savedPayment,
    });
  } catch (error) {
    console.error("Error saving payment:", error);
    res.status(500).json({ error: "Failed to save payment", message: error.message });
  }
});

// PUT /api/payments/:id - Update payment status (for admin)
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Pending", "Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    res.status(200).json({
      message: "Payment status updated",
      payment,
    });
  } catch (error) {
    console.error("Error updating payment:", error);
    res.status(500).json({ error: "Failed to update payment", message: error.message });
  }
});

// GET /api/payments - Fetch all payments (for admin panel)
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ error: "Failed to fetch payments", message: error.message });
  }
});

module.exports = router;