// routes/getPurchasedTickets.js
const express = require("express");
const router = express.Router();
const PurchasedTicket = require("../models/PurchasedTicket");

// Get all purchased tickets
router.get("/", async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/purchased-tickets from ${req.headers.origin}`);
    const tickets = await PurchasedTicket.find().sort({ createdAt: -1 });

    const ticketsWithUrls = tickets.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.img ? `http://localhost:5000${ticket.img.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (error) {
    console.error("Error fetching purchased tickets:", error);
    res.status(500).json({ error: "Failed to fetch purchased tickets", message: error.message });
  }
});

module.exports = router;