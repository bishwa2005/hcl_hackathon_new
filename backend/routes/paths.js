const express = require('express');
const router = express.Router();
const store = require('../db/store');
const aiService = require('../services/aiService');

// GET all learning paths
router.get('/', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId;
  const paths = store.getUserPaths(userId);
  res.json({ success: true, paths });
});

// GET single learning path by ID
router.get('/:id', (req, res) => {
  const db = store.loadData();
  const pathItem = db.paths.find(p => p.id === req.params.id);
  if (!pathItem) {
    return res.status(404).json({ success: false, message: 'Learning path not found' });
  }
  res.json({ success: true, path: pathItem });
});

// POST generate new AI path
router.post('/generate', async (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || req.body.userId;
    const { targetRole, currentLevel, weeklyHours, focusArea, currentSkills, learningStyle, priorCourses } = req.body;
    
    if (!targetRole) {
      return res.status(400).json({ success: false, message: 'Target role is required' });
    }

    const newPath = await aiService.generateLearningPath({
      targetRole,
      currentLevel: currentLevel || 'Beginner',
      weeklyHours: weeklyHours || 8,
      focusArea: focusArea || 'Full-Stack Development',
      currentSkills: currentSkills || [],
      learningStyle: learningStyle || 'Hands-on Projects',
      priorCourses: priorCourses || []
    });

    const user = store.getUserById(userId);
    const targetUserId = user ? user.id : 'user_demo_alex';
    newPath.userId = targetUserId;

    const db = store.loadData();
    db.paths.unshift(newPath); // prepend new path
    
    // Update user's title if not already set
    let updatedUser = user;
    if (user) {
      updatedUser = store.updateUser(targetUserId, {
        title: `Aspiring ${targetRole}`,
        targetRole: targetRole
      });
    }
    
    store.saveData(db);

    res.json({ success: true, path: newPath, user: updatedUser || db.user });
  } catch (err) {
    console.error("Error generating path:", err);
    res.status(500).json({ success: false, message: 'Failed to generate learning path' });
  }
});

// POST adapt path based on learner feedback
router.post('/adapt', async (req, res) => {
  try {
    const { pathId, feedback } = req.body;
    if (!pathId || !feedback) {
      return res.status(400).json({ success: false, message: 'Path ID and feedback are required' });
    }

    const db = store.loadData();
    const pathIndex = db.paths.findIndex(p => p.id === pathId);
    if (pathIndex === -1) {
      return res.status(404).json({ success: false, message: 'Path not found' });
    }

    const adapted = await aiService.adaptPath({
      currentPath: db.paths[pathIndex],
      feedback,
      userProfile: db.user
    });

    db.paths[pathIndex] = adapted;
    store.saveData(db);

    res.json({ success: true, path: adapted });
  } catch (err) {
    console.error("Error adapting path:", err);
    res.status(500).json({ success: false, message: 'Failed to adapt path' });
  }
});

// GET explain why node was recommended
router.get('/:id/nodes/:nodeId/why', async (req, res) => {
  try {
    const db = store.loadData();
    const pathItem = db.paths.find(p => p.id === req.params.id);
    if (!pathItem) {
      return res.status(404).json({ success: false, message: 'Learning path not found' });
    }

    const node = pathItem.nodes.find(n => n.id === req.params.nodeId);
    if (!node) {
      return res.status(404).json({ success: false, message: 'Node not found' });
    }

    // Return stored whyRecommended if present or invoke AI explainability
    if (node.whyRecommended) {
      return res.json({ success: true, rationale: node.whyRecommended });
    }

    const rationale = await aiService.explainRecommendation({
      nodeTitle: node.title,
      nodeDescription: node.description,
      userProfile: db.user,
      pathTitle: pathItem.title
    });

    // Cache into node for future lookups
    node.whyRecommended = rationale;
    store.saveData(db);

    res.json({ success: true, rationale });
  } catch (err) {
    console.error("Error fetching rationale:", err);
    res.status(500).json({ success: false, message: 'Failed to generate explanation' });
  }
});

// PATCH update node status (e.g. mark completed/in-progress)
router.patch('/:id/nodes/:nodeId', (req, res) => {
  const userId = req.headers['x-user-id'] || req.body.userId;
  const { status } = req.body;
  const db = store.loadData();
  const pathItem = db.paths.find(p => p.id === req.params.id);
  
  if (!pathItem) {
    return res.status(404).json({ success: false, message: 'Learning path not found' });
  }

  const node = pathItem.nodes.find(n => n.id === req.params.nodeId);
  if (!node) {
    return res.status(404).json({ success: false, message: 'Node not found' });
  }

  const prevStatus = node.status;
  node.status = status;

  // Calculate new overall progress
  const completedCount = pathItem.nodes.filter(n => n.status === 'completed').length;
  pathItem.progressPercentage = Math.round((completedCount / pathItem.nodes.length) * 100);

  const user = store.getUserById(userId || pathItem.userId);
  let updatedUser = user;

  // If node completed and previously wasn't, award XP
  if (status === 'completed' && prevStatus !== 'completed') {
    const reward = node.xpReward || 150;
    const newXp = (user?.xp || 0) + reward;
    const newLevel = Math.floor(newXp / 300) + 1;
    
    if (user) {
      updatedUser = store.updateUser(user.id, {
        xp: newXp,
        level: newLevel
      });
    }
    
    // Unlock next locked node automatically
    const currIndex = pathItem.nodes.findIndex(n => n.id === req.params.nodeId);
    if (currIndex !== -1 && currIndex + 1 < pathItem.nodes.length) {
      if (pathItem.nodes[currIndex + 1].status === 'locked') {
        pathItem.nodes[currIndex + 1].status = 'in-progress';
      }
    }
  }

  store.saveData(db);

  res.json({
    success: true,
    path: pathItem,
    node: node,
    user: updatedUser || db.user
  });
});

module.exports = router;
