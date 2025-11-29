// admin/controllers/adminController.js
const UnderVerification = require("../models/Underverification");
const Contact = require("../models/Contact");

const getUsers = async (req, res) => {
  try {
    res.status(501).json({ message: "Users endpoint not implemented yet" });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

const getSoldTickets = async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/admin/tickets/sold`);
    const soldTickets = await UnderVerification.find({ status: "sold" }).sort({ createdAt: -1 });

    const ticketsWithUrls = soldTickets.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5001/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5001/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (error) {
    console.error("Error fetching sold tickets:", error);
    res.status(500).json({ error: "Failed to fetch sold tickets" });
  }
};

const getUnderVerification = async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/admin/under-verification`);
    const underVerification = await UnderVerification.find({ status: "under-verification" }).sort({ createdAt: -1 });

    const ticketsWithUrls = underVerification.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5001/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5001/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (error) {
    console.error("Error fetching under verification data:", error);
    res.status(500).json({ error: "Failed to fetch under verification data" });
  }
};

const getQueries = async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/admin/contact`);
    const queries = await Contact.find().sort({ createdAt: -1 });
    res.json(queries);
  } catch (error) {
    console.error("Error fetching contact queries:", error);
    res.status(500).json({ message: "Failed to fetch queries", error: error.message });
  }
};

const getPayments = async (req, res) => {
  try {
    res.status(501).json({ message: "Payments endpoint not implemented yet" });
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ error: "Failed to fetch payment details" });
  }
};

const getPurchasedTickets = async (req, res) => {
  try {
    console.log(`[${new Date().toISOString()}] GET /api/admin/tickets/purchased`);
    const purchasedTickets = await UnderVerification.find({ status: "purchased" }).sort({ createdAt: -1 });

    const ticketsWithUrls = purchasedTickets.map((ticket) => ({
      ...ticket._doc,
      ticketImageUrl: ticket.ticketImage ? `http://localhost:5000/uploads/${ticket.ticketImage.replace(/\\/g, "/")}` : null,
      qrCodeUrl: ticket.qrCode ? `http://localhost:5000/uploads/${ticket.qrCode.replace(/\\/g, "/")}` : null,
    }));

    res.json(ticketsWithUrls);
  } catch (error) {
    console.error("Error fetching purchased tickets:", error);
    res.status(500).json({ error: "Failed to fetch purchased tickets" });
  }
};


module.exports = {
  getUsers,
  getSoldTickets,
  getUnderVerification,
  getQueries,
  getPayments,
  getPurchasedTickets,

};