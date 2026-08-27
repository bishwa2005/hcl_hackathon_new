const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');

const authRouter = require('./routes/auth');
const pathsRouter = require('./routes/paths');
const tutorRouter = require('./routes/tutor');
const quizzesRouter = require('./routes/quizzes');
const userRouter = require('./routes/user');
const intakeRouter = require('./routes/intake');
const store = require('./db/store');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize DB on startup
store.loadData();

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'LearnCraft AI Backend Engine',
    timestamp: new Date().toISOString(),
    aiEngine: process.env.GEMINI_API_KEY ? 'Google Gemini API' : 'LearnCraft Local AI Engine'
  });
});

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/paths', pathsRouter);
app.use('/api/tutor', tutorRouter);
app.use('/api/quizzes', quizzesRouter);
app.use('/api/user', userRouter);
app.use('/api/intake', intakeRouter);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});

// Start HTTP server only if executed directly (not when required as Vercel serverless handler)
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 LearnCraft AI Backend running on http://localhost:${PORT}`);
    console.log(`🤖 AI Engine: ${process.env.GEMINI_API_KEY ? 'Google Gemini 2.5 Flash API' : 'Smart Local AI Engine'}`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
