// admin/routes/verifiedTickets.js
const express = require("express");
const router = express.Router();
const Ticket = require("../models/Underverification");

// GET /verified-tickets
router.get("/", async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/verified-tickets from ${req.headers.origin}`);
    const verifiedTickets = await Ticket.find({ status: "verified" }).sort({ createdAt: -1 });

    const ticketsWithUrls = verifiedTickets.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5001/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5001/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (err) {
    console.error("Error fetching verified tickets:", err);
    res.status(500).json({ error: "Failed to fetch verified tickets", message: err.message });
  }
});

module.exports = router;