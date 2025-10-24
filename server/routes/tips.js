const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Tip = require('../models/Tip');

// Get all tips (sorted by likes)
router.get('/', async (req, res) => {
  try {
    const tips = await Tip.find().populate('user', 'email').sort({ likes: -1 });
    res.json(tips);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create tip
router.post('/', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const tip = new Tip({ title, content, user: req.user.id });
    await tip.save();
    await tip.populate('user', 'email');
    res.json(tip);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Like tip
router.put('/:id/like', auth, async (req, res) => {
  try {
    const tip = await Tip.findById(req.params.id);
    if (!tip) return res.status(404).json({ msg: 'Tip not found!' });
    tip.likes += 1;
    await tip.save();
    res.json(tip);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;