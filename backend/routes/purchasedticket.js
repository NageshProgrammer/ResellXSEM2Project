// backend/routes/purchasedticket.js
const express = require("express");
const router = express.Router();
const PurchasedTicket = require("../models/PurchasedTicket");

router.post("/purchase", async (req, res) => {
  try {
    const purchaseData = req.body;
    console.log("Received purchase data:", purchaseData);

    const purchasedTicket = new PurchasedTicket(purchaseData);
    const savedTicket = await purchasedTicket.save();

    res.status(201).json({
      message: "Ticket purchased successfully",
      ticket: savedTicket,
    });
  } catch (error) {
    console.error("Error saving purchased ticket:", error);
    res.status(500).json({ error: "Failed to save purchased ticket", message: error.message });
  }
});

module.exports = router;