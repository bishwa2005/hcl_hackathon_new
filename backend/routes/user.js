const express = require('express');
const router = express.Router();
const store = require('../db/store');

// GET user profile & stats
router.get('/profile', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId;
  const user = store.getUserById(userId);
  res.json({ success: true, user: user || store.loadData().user });
});

// PATCH update profile or skills radar & preferences
router.patch('/profile', (req, res) => {
  const userId = req.headers['x-user-id'] || req.body.userId;
  const { name, title, dailyGoalMinutes, skillsRadar, learningPreferences, completedCourses, targetCareer } = req.body;
  
  const updates = {};
  if (name) updates.name = name;
  if (title) updates.title = title;
  if (dailyGoalMinutes) updates.dailyGoalMinutes = dailyGoalMinutes;
  if (skillsRadar) updates.skillsRadar = skillsRadar;
  if (learningPreferences) updates.learningPreferences = learningPreferences;
  if (completedCourses) updates.completedCourses = completedCourses;
  if (targetCareer) updates.targetCareer = targetCareer;

  const targetUser = store.getUserById(userId);
  const targetId = targetUser ? targetUser.id : (store.loadData().user?.id || 'user_demo_alex');
  const updated = store.updateUser(targetId, updates);

  res.json({ success: true, user: updated });
});

// POST generate new verified certificate
router.post('/certificate', (req, res) => {
  const userId = req.headers['x-user-id'] || req.body.userId;
  const { pathTitle, score } = req.body;
  const user = store.getUserById(userId);
  const targetId = user ? user.id : (store.loadData().user?.id || 'user_demo_alex');

  const certId = `CERT-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const newCert = {
    id: certId,
    title: pathTitle || "AI-Powered Learning Path Mastery",
    issuedDate: new Date().toISOString().split('T')[0],
    score: score || "96%",
    verificationHash: `0x${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 6)}`
  };

  const certificates = user.certificates || [];
  certificates.unshift(newCert);

  // Bonus XP for earning certificate
  const newXp = (user.xp || 0) + 500;
  const newLevel = Math.floor(newXp / 300) + 1;

  const updatedUser = store.updateUser(targetId, {
    certificates,
    xp: newXp,
    level: newLevel
  });

  res.json({
    success: true,
    certificate: newCert,
    user: updatedUser
  });
});

module.exports = router;
