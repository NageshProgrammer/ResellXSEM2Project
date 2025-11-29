// admin/routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const {
  getUsers,
  getSoldTickets,
  getUnderVerification,
  getQueries,
  getPayments,
} = require("../controllers/adminController");

// Admin API routes
router.get("/users", getUsers);
router.get("/tickets/sold", getSoldTickets);
router.get("/under-verification", getUnderVerification);
router.get("/contact", getQueries);
router.get("/payments", getPayments);

module.exports = router;