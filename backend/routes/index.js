const express = require('express');
const router = express.Router();

// Import controller
const { home } = require('../controller/indexController');

// Home route
router.get('/', home);

module.exports = router;
