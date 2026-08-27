const express = require('express');
const router = express.Router();
const store = require('../db/store');
const aiService = require('../services/aiService');

// GET quiz for specific node
router.get('/:nodeId', (req, res) => {
  const { nodeId } = req.params;
  const db = store.loadData();
  
  if (db.quizzes && db.quizzes[nodeId]) {
    return res.json({ success: true, quiz: db.quizzes[nodeId] });
  }

  // Find node in any path to generate dynamic quiz
  let targetNode = null;
  for (const p of db.paths) {
    const found = p.nodes.find(n => n.id === nodeId);
    if (found) {
      targetNode = found;
      break;
    }
  }

  if (!targetNode) {
    targetNode = {
      id: nodeId,
      title: "Interactive Skill Evaluation",
      keyConcepts: ["Architecture", "Implementation", "Best Practices"]
    };
  }

  const generatedQuiz = aiService.generateQuizForNode(targetNode);
  db.quizzes = db.quizzes || {};
  db.quizzes[nodeId] = generatedQuiz;
  store.saveData(db);

  res.json({ success: true, quiz: generatedQuiz });
});

// POST evaluate quiz attempt
router.post('/evaluate', (req, res) => {
  const userId = req.headers['x-user-id'] || req.body.userId;
  const { nodeId, answers, pathId } = req.body;
  const db = store.loadData();
  const quiz = db.quizzes ? db.quizzes[nodeId] : null;

  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz data not found' });
  }

  let totalQuestions = quiz.questions.length;
  let correctCount = 0;
  const results = [];

  quiz.questions.forEach((q, idx) => {
    const userAns = answers[q.id];
    const isCorrect = userAns === q.correctIndex;
    if (isCorrect) correctCount++;
    results.push({
      questionId: q.id,
      userAnswer: userAns,
      correctAnswer: q.correctIndex,
      isCorrect,
      explanation: q.explanation
    });
  });

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const passed = percentage >= 70;
  let xpEarned = 0;

  const user = store.getUserById(userId);
  let updatedUser = user;

  if (passed) {
    xpEarned = 150 + Math.round(percentage * 0.5);
    const newXp = (user?.xp || 0) + xpEarned;
    const newLevel = Math.floor(newXp / 300) + 1;

    if (user) {
      updatedUser = store.updateUser(user.id, {
        xp: newXp,
        level: newLevel
      });
    }

    // Update node status to completed if pathId passed
    if (pathId) {
      const pItem = db.paths.find(p => p.id === pathId);
      if (pItem) {
        const node = pItem.nodes.find(n => n.id === nodeId);
        if (node) {
          node.status = 'completed';
          const completedCount = pItem.nodes.filter(n => n.status === 'completed').length;
          pItem.progressPercentage = Math.round((completedCount / pItem.nodes.length) * 100);
          
          // Unlock next locked node
          const currIdx = pItem.nodes.findIndex(n => n.id === nodeId);
          if (currIdx !== -1 && currIdx + 1 < pItem.nodes.length) {
            if (pItem.nodes[currIdx + 1].status === 'locked') {
              pItem.nodes[currIdx + 1].status = 'in-progress';
            }
          }
        }
      }
    }
  }

  store.saveData(db);

  res.json({
    success: true,
    passed,
    score: percentage,
    correctCount,
    totalQuestions,
    xpEarned,
    results,
    user: updatedUser || db.user
  });
});

module.exports = router;
