const express = require('express');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

const router = express.Router();

// Get public portfolio
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const portfolio = await Portfolio.findOne({ user: user._id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });

    res.json(portfolio);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
