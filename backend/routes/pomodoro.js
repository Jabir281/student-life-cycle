const express = require('express');
const { protect } = require('../middleware/auth');
const Session = require('../models/Session');

const router = express.Router();

// Save session
router.post('/', protect, async (req, res) => {
  try {
    const { focusTime } = req.body;
    const session = await Session.create({
      userId: req.user._id,
      focusTime,
    });

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user sessions
router.get('/', protect, async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get analytics
router.get('/analytics', protect, async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user._id });
    
    if (sessions.length === 0) {
      return res.json({ best: 0, worst: 0, average: 0, total: 0 });
    }
    
    const focusTimes = sessions.map(s => s.focusTime);
    const best = Math.max(...focusTimes);
    const worst = Math.min(...focusTimes);
    const total = focusTimes.reduce((sum, time) => sum + time, 0);
    const average = total / sessions.length;
    
    res.json({ best, worst, average, total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;