const express = require('express');
const router = express.Router();
const store = require('../db/store');

// POST /api/auth/register - Register a new user
router.post('/register', (req, res) => {
  try {
    const { name, email, password, targetRole, experienceLevel, learningStyle } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Full name is required' });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Valid email address is required' });
    }

    const existingUser = store.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'An account with this email already exists. Please sign in.' 
      });
    }

    const newUser = store.createUser({
      name: name.trim(),
      email: email.trim(),
      password: password || 'password123',
      targetRole: targetRole || 'Full-Stack Developer',
      experienceLevel: experienceLevel || 'Beginner',
      learningStyle: learningStyle || 'Hands-on Projects'
    });

    res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to LearnCraft AI.',
      user: newUser
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ success: false, message: 'Registration failed', error: err.message });
  }
});

// POST /api/auth/login - Log in with email / username and password
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Email or username is required' });
    }

    const users = store.getUsers();
    const cleanIdentifier = email.trim().toLowerCase();

    // Match by email or by name
    const foundUser = users.find(u => 
      (u.email && u.email.toLowerCase() === cleanIdentifier) || 
      (u.name && u.name.toLowerCase() === cleanIdentifier)
    );

    if (!foundUser) {
      return res.status(401).json({ 
        success: false, 
        message: 'Account not found. Please check your credentials or create a new account.' 
      });
    }

    // In a demo app, we verify password if provided, or allow password123
    if (foundUser.password && password && foundUser.password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid password. Please try again.' });
    }

    res.json({
      success: true,
      message: `Welcome back, ${foundUser.name}!`,
      user: foundUser
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Login failed', error: err.message });
  }
});

// POST /api/auth/demo-login - Quick 1-click Demo learner
router.post('/demo-login', (req, res) => {
  try {
    const demoUser = store.getUserById('user_demo_alex');
    res.json({
      success: true,
      message: 'Logged in as Demo Learner (Alex Morgan)',
      user: demoUser
    });
  } catch (err) {
    console.error('Demo login error:', err);
    res.status(500).json({ success: false, message: 'Failed to log in as demo user' });
  }
});

// GET /api/auth/users - List available accounts for switching
router.get('/users', (req, res) => {
  try {
    const users = store.getUsers().map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      title: u.title,
      level: u.level,
      xp: u.xp,
      targetRole: u.targetRole
    }));
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch accounts' });
  }
});

// GET /api/auth/me - Get current user by header/query
router.get('/me', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || req.query.userId;
    const user = store.getUserById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch user profile' });
  }
});

module.exports = router;
