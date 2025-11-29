// admin/routes/underVerificationRoutes.js
const express = require("express");
const router = express.Router();
const Ticket = require("../models/Underverification");

// GET /under-verification
router.get("/", async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/under-verification from ${req.headers.origin}`);
    const underVerificationTickets = await Ticket.find({
      status: "under-verification",
    }).sort({ createdAt: -1 });

    const ticketsWithUrls = underVerificationTickets.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5000/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5000/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (err) {
    console.error("Error fetching under verification tickets:", err);
    res.status(500).json({ error: "Failed to fetch under verification tickets", message: err.message });
  }
});

// GET /sold-tickets
router.get("/sold-tickets", async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/under-verification/sold-tickets from ${req.headers.origin}`);
    const soldTickets = await Ticket.find({ status: "sold" }).sort({ createdAt: -1 });

    const ticketsWithUrls = soldTickets.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5000/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5000/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (err) {
    console.error("Error fetching sold tickets:", err);
    res.status(500).json({ error: "Failed to fetch sold tickets", message: err.message });
  }
});

// PATCH /under-verification/:id
router.patch("/:id", async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  if (!["verified", "not_verified", "sold", "under-verification"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  try {
    console.log(`[${new Date().toISOString()}] PATCH /api/under-verification/${id} to status ${status}`);
    const ticket = await Ticket.findByIdAndUpdate(id, { status }, { new: true });
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }
    res.json({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5000/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5000/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    });
  } catch (error) {
    console.error("Error updating ticket status:", error);
    res.status(500).json({ error: "Failed to update ticket status", message: error.message });
  }
});

module.exports = router;