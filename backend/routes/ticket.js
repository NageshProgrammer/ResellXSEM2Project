  // backend/routes/ticket.js
  const express = require("express");
  const router = express.Router();
  const multer = require("multer");
  const path = require("path");
  const Ticket = require("../models/Ticket");
  const User = require("../models/User");

  // Multer configuration for file uploads
  const storage = multer.diskStorage({
    destination: "./uploads/",
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  });

  const upload = multer({
    storage: storage,
    limits: { fileSize: 5000000 },
    fileFilter: (req, file, cb) => {
      const filetypes = /jpeg|jpg|png/;
      const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
      const mimetype = filetypes.test(file.mimetype);
      if (extname && mimetype) {
        return cb(null, true);
      }
      cb(new Error("Error: Images only (jpeg, jpg, png)!"));
    },
  }).fields([
    { name: "ticketImage", maxCount: 1 },
    { name: "qrCode", maxCount: 1 },
  ]);

  // Sell Ticket
  router.post("/sell", upload, async (req, res) => {
    try {
      const {
        category,
        event,
        description,
        price,
        name,
        contact,
        address,
        email,
        termsAccepted,
      } = req.body;

      if (!req.files || !req.files.ticketImage || !req.files.qrCode) {
        return res.status(400).json({ message: "Please upload both ticket image and QR code" });
      }
      if (termsAccepted !== "true") {
        return res.status(400).json({ message: "Please accept terms and conditions" });
      }
      if (!category || !event || !description || !price || !name || !contact || !address || !email) {
        return res.status(400).json({ message: "All text fields are required" });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const ticket = new Ticket({
        category,
        event,
        description,
        price: parseFloat(price),
        ticketImage: req.files.ticketImage[0].path,
        qrCode: req.files.qrCode[0].path,
        name,
        contact,
        address,
        email,
        soldBy: user._id,
        termsAccepted: true,
      });

      const savedTicket = await ticket.save();

      const baseUrl = "http://localhost:5000";
      const ticketData = {
        event: savedTicket.event,
        price: savedTicket.price,
        category: savedTicket.category,
        imageUrl: `${baseUrl}/uploads/${path.basename(savedTicket.ticketImage)}`,
        createdAt: savedTicket.createdAt,
      };

      user.ticketsSold.push(ticketData);
      await user.save();

      res.status(201).json({
        message: "Ticket submitted successfully",
        ticket: savedTicket,
        user: {
          email: user.email,
          ticketsSold: user.ticketsSold,
        },
      });
    } catch (error) {
      console.error("Error in /sell:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  });

  // Fetch Verified Tickets
  router.get("/verified-tickets", async (req, res) => {
    try {
      const tickets = await Ticket.find({ status: "verified" });
      res.json(tickets);
    } catch (err) {
      console.error("Error fetching verified tickets:", err);
      res.status(500).json({ message: "Server error" });
    }
  });

  // Update Ticket Status
  router.patch("/:id", async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!["sold", "under-verification", "verified", "not_verified"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    try {
      const ticket = await Ticket.findByIdAndUpdate(id, { status }, { new: true });
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }
      res.json(ticket);
    } catch (error) {
      console.error("Error updating ticket status:", error);
      res.status(500).json({ error: "Failed to update ticket status", message: error.message });
    }
  });

  module.exports = router;