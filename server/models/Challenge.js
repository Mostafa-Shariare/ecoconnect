const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  impactMetrics: {
    co2Saved: { type: Number, default: 0 },
    totalActions: { type: Number, default: 0 }
  }
}, { timestamps: true });

module.exports = mongoose.model('Challenge', challengeSchema);