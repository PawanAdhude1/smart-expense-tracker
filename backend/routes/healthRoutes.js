
const express = require('express');
const router = express.Router();

// GET /api/health
// Public route - used to verify the server is alive.
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Expense Tracker API is running',
    environment: process.env.NODE_ENV,
    uptime: `${Math.floor(process.uptime())} seconds`,
  });
});

module.exports = router;
