const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

// POST ask AI Tutor a question
router.post('/chat', async (req, res) => {
  try {
    const { question, contextNode, chatHistory } = req.body;
    
    if (!question || question.trim() === '') {
      return res.status(400).json({ success: false, message: 'Question cannot be empty' });
    }

    const reply = await aiService.answerTutorQuestion({
      question,
      contextNode,
      chatHistory
    });

    res.json({
      success: true,
      answer: reply.answer,
      timestamp: reply.timestamp
    });
  } catch (err) {
    console.error("Error in AI Tutor route:", err);
    res.status(500).json({ success: false, message: 'Failed to process AI tutor request' });
  }
});

module.exports = router;
