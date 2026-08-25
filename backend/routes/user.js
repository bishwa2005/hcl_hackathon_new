const express = require('express');
const router = express.Router();
const store = require('../db/store');

// GET user profile & stats
router.get('/profile', (req, res) => {
  const db = store.loadData();
  res.json({ success: true, user: db.user });
});

// PATCH update profile or skills radar & preferences
router.patch('/profile', (req, res) => {
  const { name, title, dailyGoalMinutes, skillsRadar, learningPreferences, completedCourses, targetCareer } = req.body;
  const db = store.loadData();

  if (name) db.user.name = name;
  if (title) db.user.title = title;
  if (dailyGoalMinutes) db.user.dailyGoalMinutes = dailyGoalMinutes;
  if (skillsRadar) db.user.skillsRadar = skillsRadar;
  if (learningPreferences) db.user.learningPreferences = learningPreferences;
  if (completedCourses) db.user.completedCourses = completedCourses;
  if (targetCareer) db.user.targetCareer = targetCareer;

  store.saveData(db);
  res.json({ success: true, user: db.user });
});

// POST generate new verified certificate
router.post('/certificate', (req, res) => {
  const { pathTitle, score } = req.body;
  const db = store.loadData();

  const certId = `CERT-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const newCert = {
    id: certId,
    title: pathTitle || "AI-Powered Learning Path Mastery",
    issuedDate: new Date().toISOString().split('T')[0],
    score: score || "96%",
    verificationHash: `0x${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 6)}`
  };

  db.user.certificates = db.user.certificates || [];
  db.user.certificates.unshift(newCert);

  // Bonus XP for earning certificate
  db.user.xp = (db.user.xp || 0) + 500;
  db.user.level = Math.floor(db.user.xp / 300) + 1;

  store.saveData(db);

  res.json({
    success: true,
    certificate: newCert,
    user: db.user
  });
});

module.exports = router;
