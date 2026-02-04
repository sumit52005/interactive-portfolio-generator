const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  template: { type: String, default: 'minimal' },
  hero: {
    name: String,
    role: String,
    bio: String
  },
  skills: [{ name: String, level: Number }],
  projects: [{
    title: String,
    description: String,
    github: String,
    live: String
  }],
  education: [{
    degree: String,
    institution: String,
    year: String
  }],
  socialLinks: {
    github: String,
    linkedin: String,
    twitter: String
  }
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
