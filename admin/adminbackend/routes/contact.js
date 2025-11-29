const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// GET /api/admin/contact - Fetch all contact queries
router.get('/', async (req, res) => {
  try {
    const queries = await Contact.find().sort({ createdAt: -1 });
    res.json(queries);
  } catch (error) {
    console.error('Error fetching contact queries:', error);
    res.status(500).json({ message: 'Failed to fetch queries', error: error.message });
  }
});

module.exports = router;