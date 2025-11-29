const express = require("express");
const   router = express.Router();
const Contact = require("../models/Contact");

router.post("/", async (req, res) => {
  console.log("POST /api/contact received:", req.body);
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const contactData = { name, email, subject, message };
    const contactMessage = new Contact(contactData);
    await contactMessage.save();  
    console.log("Saved to Contact_Queries:", contactMessage);

    res.status(201).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error in POST /api/contact:", error);
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: "Validation failed", errors });
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;