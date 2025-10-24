const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Challenge = require('../models/Challenge');
const User = require('../models/User');

// Get all challenges
router.get('/', async (req, res) => {
  try {
    const challenges = await Challenge.find().populate('participants', 'email');
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create challenge (admin-ish, or just for demo)
router.post('/', auth, async (req, res) => {
  try {
    const { name, description } = req.body;
    const challenge = new Challenge({ name, description });
    await challenge.save();
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Join challenge
router.put('/:id/join', auth, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ msg: 'Challenge not found!' });
    if (!challenge.participants.includes(req.user.id)) {
      challenge.participants.push(req.user.id);
      await challenge.save();
      // Update user
      await User.findByIdAndUpdate(req.user.id, { $push: { challenges: challenge._id } });
    }
    await challenge.populate('participants', 'email');
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update impact (e.g., log action)
router.put('/:id/action', auth, async (req, res) => {
  try {
    const { co2Saved } = req.body; // e.g., 0.1 for a bottle
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ msg: 'Challenge not found!' });
    challenge.impactMetrics.co2Saved += co2Saved || 0;
    challenge.impactMetrics.totalActions += 1;
    await challenge.save();
    res.json(challenge.impactMetrics);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;