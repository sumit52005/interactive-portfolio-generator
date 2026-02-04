require('dotenv').config(); // ALWAYS FIRST

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const portfolioRoutes = require('./routes/portfolio');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/portfolio', portfolioRoutes);

// Public portfolio route
app.get('/portfolio/:username', (req, res) => {
  res.send('Portfolio page for ' + req.params.username);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => 
  console.log(`🚀 Server running on port ${PORT}`)
);
