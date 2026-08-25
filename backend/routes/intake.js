const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const store = require('../db/store');

// POST /api/intake/chat - Conversational goal & background discovery
router.post('/chat', async (req, res) => {
  try {
    const { message, chatHistory, currentProfile } = req.body;
    if (!message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const result = await aiService.analyzeLearnerIntake({
      message,
      chatHistory: chatHistory || [],
      currentProfile: currentProfile || {}
    });

    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Intake chat error:", err);
    res.status(500).json({ success: false, message: 'Failed to analyze intake message', error: err.message });
  }
});

// POST /api/intake/profile - Direct save of discovered profile
router.post('/profile', (req, res) => {
  try {
    const { profile } = req.body;
    const db = store.loadData();
    db.user.profile = {
      ...(db.user.profile || {}),
      ...profile
    };
    if (profile.targetRole) {
      db.user.title = profile.targetRole;
    }
    store.saveData(db);
    res.json({ success: true, user: db.user });
  } catch (err) {
    console.error("Error saving profile:", err);
    res.status(500).json({ success: false, message: 'Failed to update profile' });
  }
});

module.exports = router;
