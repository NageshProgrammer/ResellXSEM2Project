// admin/routes/payments.js
const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const PurchasedTicket = require("../models/PurchasedTicket");

// GET /api/payments - Fetch all payments with ticket details
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: "purchasedTicketId",
        select: "ticketDesc category",
      })
      .sort({ createdAt: -1 });
    const paymentsWithDetails = payments.map((payment) => ({
      _id: payment._id,
      userEmail: payment.userEmail,
      ticketEvent: payment.purchasedTicketId?.ticketDesc || "N/A",
      amount: payment.amount,
      paymentMode: payment.paymentMode,
      status: payment.status,
      createdAt: payment.createdAt,
      category: payment.purchasedTicketId?.category || "N/A",
    }));
    res.status(200).json(paymentsWithDetails);
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ error: "Failed to fetch payments", message: error.message });
  }
});

// PUT /api/payments/:id - Update payment status (for admin)
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Pending", "Confirmed", "Cancelled", "Verified"].includes(status)) {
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

module.exports = router;