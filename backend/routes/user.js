const express = require('express');
const Portfolio = require('../models/Portfolio');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user portfolio
router.get('/profile', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio.hero);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, role, bio } = req.body;
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { 'hero.name': name, 'hero.role': role, 'hero.bio': bio },
      { new: true, upsert: true }
    );
    res.json(portfolio.hero);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user skills
router.get('/skills', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio.skills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user skills
router.put('/skills', auth, async (req, res) => {
  try {
    const { skills } = req.body;
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { skills },
      { new: true, upsert: true }
    );
    res.json(portfolio.skills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user projects
router.get('/projects', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio.projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user projects
router.put('/projects', auth, async (req, res) => {
  try {
    const { projects } = req.body;
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { projects },
      { new: true, upsert: true }
    );
    res.json(portfolio.projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user education
router.get('/education', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio.education);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user education
router.put('/education', auth, async (req, res) => {
  try {
    const { education } = req.body;
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { education },
      { new: true, upsert: true }
    );
    res.json(portfolio.education);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user social links
router.get('/social-links', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio.socialLinks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user social links
router.put('/social-links', auth, async (req, res) => {
  try {
    const { socialLinks } = req.body;
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { socialLinks },
      { new: true, upsert: true }
    );
    res.json(portfolio.socialLinks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user template
router.get('/template', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json({ template: portfolio.template });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user template
router.put('/template', auth, async (req, res) => {
  try {
    const { template } = req.body;
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { template },
      { new: true, upsert: true }
    );
    res.json({ template: portfolio.template });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
