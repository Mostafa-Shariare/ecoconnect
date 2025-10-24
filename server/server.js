const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🗄️ MongoDB connected! 🌍'))
  .catch(err => console.error('DB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tips', require('./routes/tips'));
app.use('/api/challenges', require('./routes/challenges'));

// Test route
app.get('/', (req, res) => res.json({ message: 'EcoConnect Backend Live! 💚' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));