# 📘 LearnCraft AI — Comprehensive Technical & System Documentation

> **Version:** 1.0.0  
> **Target Audience:** Developers, System Architects, Hackathon Judges, and End Users  
> **Repository:** [bishwa2005/learn_craft_ai](file:///d:/hcl_ai_hackathon%20_project)  
> **License:** MIT License  

---

## 📑 Table of Contents

1. [Executive Summary](#-1-executive-summary)
2. [High-Level Architecture](#-2-high-level-architecture)
3. [Dual AI Engine Architecture](#-3-dual-ai-engine-architecture)
4. [Core Features & System Modules](#-4-core-features--system-modules)
   - [4.1 Conversational Goal Discovery & Intake](#41-conversational-goal-discovery--intake)
   - [4.2 Milestone Roadmap Generator](#42-milestone-roadmap-generator)
   - [4.3 Explainable AI (XAI) Recommendation Engine](#43-explainable-ai-xai-recommendation-engine)
   - [4.4 Contextual 24/7 AI Tutor Lab](#44-contextual-247-ai-tutor-lab)
   - [4.5 Dynamic Adaptive Learning Engine](#45-dynamic-adaptive-learning-engine)
   - [4.6 Gamification, Knowledge Quizzes & Skill Radar](#46-gamification-knowledge-quizzes--skill-radar)
5. [Complete REST API Reference](#-5-complete-rest-api-reference)
6. [Data Models & Persistence Schema](#-6-data-models--persistence-schema)
7. [Frontend Architecture & Component Hierarchy](#-7-frontend-architecture--component-hierarchy)
8. [Installation, Configuration & Running Locally](#-8-installation-configuration--running-locally)
9. [Troubleshooting & FAQ](#-9-troubleshooting--faq)

---

## 🌟 1. Executive Summary

Traditional digital learning platforms offer catalogs of thousands of disjointed courses, leaving learners overwhelmed by the lack of clear sequencing, prerequisite mapping, and personalized feedback.

**LearnCraft AI** is an intelligent, full-stack learning acceleration platform that transforms ambiguous career goals into tailored, 4-phase milestone roadmaps.

### Key Value Propositions
- **Pedagogical Explainability:** Explains *why* each module is recommended based on specific skill gaps and industry demands.
- **Milestone-Driven Learning:** Integrates practical portfolio deliverables, curated multi-modal resources, and knowledge verification quizzes into every step.
- **Real-Time Contextual Tutoring:** Provides a 24/7 AI tutor equipped with ELI5 analogies, production code snippets, and mock interview drills anchored to the active module.
- **Zero-Downtime Dual AI Engine:** Powered by Google Gemini 2.5 Flash with an automated, resilient local AI fallback system.

---

## 🏗️ 2. High-Level Architecture

```mermaid
graph TD
    Client["Frontend (React 18 + Vite + Tailwind CSS)"]
    API_Gateway["Express.js API Gateway (Port 5000)"]
    
    subgraph "Backend Services"
        AuthRouter["/api/user (Profile & Certs)"]
        IntakeRouter["/api/intake (Conversational Profiling)"]
        PathsRouter["/api/paths (Milestone Roadmap Engine)"]
        TutorRouter["/api/tutor (AI Contextual Mentor)"]
        QuizRouter["/api/quizzes (Dynamic Knowledge Checks)"]
        
        AIService["AI Engine (services/aiService.js)"]
        Store["File Store DB (db/store.js -> data/db.json)"]
    end
    
    subgraph "AI Providers"
        Gemini["Google Gemini 2.5 Flash API"]
        LocalAI["Smart Local Rule & Heuristic Engine"]
        AICache["TTL In-Memory Response Cache (15 min)"]
    end

    Client -->|HTTP/REST /api/*| API_Gateway
    API_Gateway --> IntakeRouter
    API_Gateway --> PathsRouter
    API_Gateway --> TutorRouter
    API_Gateway --> QuizRouter
    API_Gateway --> AuthRouter
    
    IntakeRouter --> AIService
    PathsRouter --> AIService
    TutorRouter --> AIService
    QuizRouter --> AIService
    
    PathsRouter --> Store
    QuizRouter --> Store
    AuthRouter --> Store
    
    AIService --> AICache
    AICache -->|Cache Miss| Gemini
    Gemini -.->|Fallback on Failure/Rate Limit| LocalAI
```

### Directory Structure

```
learn_craft_ai/
├── .env                         # Root environment configuration (PORT, GEMINI_API_KEY)
├── package.json                 # Monorepo runner scripts (concurrently)
├── README.md                    # Quickstart guide
├── DOCUMENTATION.md             # In-depth technical specification
├── backend/                     # Express.js REST API Server
│   ├── data/
│   │   └── db.json              # File-based JSON datastore
│   ├── db/
│   │   └── store.js             # Data access layer & seed initializers
│   ├── routes/
│   │   ├── intake.js            # Conversational profiling routes
│   │   ├── paths.js             # Learning paths CRUD, progress & adaptation
│   │   ├── quizzes.js           # Quiz generation & evaluation
│   │   ├── tutor.js             # AI Tutor chat endpoints
│   │   └── user.js              # User profile, skills radar & certificates
│   ├── services/
│   │   └── aiService.js         # Gemini 2.5 Flash client & Local AI Fallback engine
│   └── server.js                # Express app entrypoint & middleware configuration
└── frontend/                    # Vite + React 18 Single Page Application
    ├── index.html               # Web application HTML shell
    ├── vite.config.js           # Vite dev server configuration & API proxy
    ├── tailwind.config.js       # Tailwind CSS design system tokens
    └── src/
        ├── App.jsx              # Main application shell and tab router
        ├── api.js               # Centralized Axios / Fetch API client layer
        ├── index.css            # Custom CSS animations & Tailwind utilities
        └── components/
            ├── AITutorChat.jsx          # Context-aware 24/7 AI mentor chat
            ├── AnalyticsDashboard.jsx   # Radar charts, streak analytics & progress
            ├── CertificateView.jsx      # Digital certificate generator & verification
            ├── ConversationalIntake.jsx # Natural language intake assistant
            ├── DashboardOverview.jsx    # Home dashboard, stats & current trajectory
            ├── Navbar.jsx               # Top navigation & user stats banner
            ├── NodeDetailModal.jsx      # Module deep-dive, resources & deliverables
            ├── QuizModal.jsx            # Interactive quiz modal with XP rewards
            ├── RoadmapVisualizer.jsx    # Interactive milestone roadmap tree
            └── SkillAssessmentForm.jsx  # Multi-factor manual & AI intake form
```

---

## ⚡ 3. Dual AI Engine Architecture

LearnCraft AI uses a **Dual-Engine AI pipeline** to ensure high availability and responsiveness under any network or API condition:

```mermaid
flowchart LR
    Request[User Request] --> CacheCheck{In-Memory Cache Hit?}
    CacheCheck -- Yes --> ReturnCache[Return Cached Response <5ms]
    CacheCheck -- No --> CheckKey{Gemini API Key Available?}
    CheckKey -- Yes --> CallGemini[Call Gemini 2.5 Flash with 7.5s Timeout]
    CallGemini -- Success --> SaveCache[Cache Result] --> ReturnResult[Return AI Response]
    CallGemini -- Timeout / Rate Limit / Error --> Fallback[Trigger Smart Local AI Engine]
    CheckKey -- No --> Fallback
    Fallback --> SaveCache --> ReturnResult
```

### Key Highlights of the AI Engine
1. **Google Gemini 2.5 Flash:** Generates deep contextual reasoning, adaptive roadmaps, customized quizzes, and real-time tutoring.
2. **Smart Local Heuristic Engine:** An offline rule and heuristic engine that activates automatically if the Gemini API key is absent, rate-limited, or exceeds a 7.5-second timeout.
3. **15-Minute Response Cache:** In-memory key-value caching prevents redundant API invocations for frequent queries and roadmap nodes.

---

## 🧩 4. Core Features & System Modules

### 4.1 Conversational Goal Discovery & Intake
- **Dual-mode input:** Learners can either use natural language conversation or a structured form.
- **Extraction parameters:** Identifies target roles, baseline proficiency, weekly commitment, learning preferences (*Hands-on*, *Visual/Video*, *Deep Theory*, *Fast-track Bootcamp*), and prior knowledge.

### 4.2 Milestone Roadmap Generator
Roadmaps are organized into a 4-phase milestone structure:
1. **Phase 1: Foundations & Architecture** (Mental models, toolchains, core primitives)
2. **Phase 2: Deep Dive & Core Implementation** (Production patterns, error boundaries, caching)
3. **Phase 3: AI Augmentation & Cloud Scale** (LLM APIs, RAG pipelines, vector embeddings)
4. **Phase 4: Capstone & Industry Mastery** (End-to-end cloud platform, CI/CD, observability)

### 4.3 Explainable AI (XAI) Recommendation Engine
Clicking *"Why Recommended"* on any roadmap node provides an AI explanation covering:
- Target skill gap closure
- Current industry demand
- Prerequisite sequencing justification
- Alignment with the learner's chosen learning style

### 4.4 Contextual 24/7 AI Tutor Lab
An interactive mentor attached to the active learning module with 4 pre-engineered query modes:
- **Production Code Example:** Generates typed, defensive TypeScript/JavaScript implementations.
- **Mock Technical Interview:** Simulates technical interview questions with grading rubrics.
- **ELI5 Analogy:** Translates complex distributed concepts into relatable everyday analogies.
- **Hands-on Challenge:** Creates coding exercises with test specifications.

### 4.5 Dynamic Adaptive Learning Engine
When learners request adjustments (e.g., *"Make it more focused on Rust and WebAssembly"* or *"I only have 4 hours a week"*), the engine recalibrates the remaining milestones and updates estimated durations.

### 4.6 Gamification, Knowledge Quizzes & Skill Radar
- **XP Progression & Levels:** XP is awarded for module completion and quiz performance.
- **Dynamic Quizzes:** Tailored multi-choice knowledge checks per module with instant explanations.
- **Skill Radar:** Recharts-powered 6-axis visual radar tracking proficiency vs. target competency.
- **Verifiable Certificates:** Generates digital certificates with SHA-256 verification hashes upon completing milestone tracks.

---

## 📡 5. Complete REST API Reference

### Base URL: `http://localhost:5000`

### 5.1 Health Check
- **Endpoint:** `GET /api/health`
- **Description:** Returns server status and active AI engine.
- **Sample Response:**
```json
{
  "status": "online",
  "app": "LearnCraft AI Backend Engine",
  "timestamp": "2026-08-25T13:20:08.267Z",
  "aiEngine": "Google Gemini API"
}
```

---

### 5.2 Conversational Intake
- **Endpoint:** `POST /api/intake/chat`
- **Request Body:**
```json
{
  "message": "I want to become a Senior AI Engineer specializing in LLMs and RAG with 10 hours a week.",
  "chatHistory": [],
  "currentProfile": {}
}
```
- **Response:**
```json
{
  "success": true,
  "replyMessage": "Fantastic! I've analyzed your goals. Based on your interest in AI & Machine Learning Engineer...",
  "extractedProfile": {
    "targetRole": "AI & Machine Learning Engineer",
    "currentLevel": "Beginner",
    "weeklyHours": 10,
    "learningStyle": "Hands-on Projects",
    "focusArea": "LLMs, Vector Databases & PyTorch",
    "identifiedSkillGaps": ["Deep Learning Math", "Model Fine-tuning", "RAG Pipelines"],
    "readyToGenerate": true
  }
}
```

---

### 5.3 Learning Paths

#### Fetch All Paths
- **Endpoint:** `GET /api/paths`
- **Response:** `{ "success": true, "paths": [ ... ] }`

#### Generate New Path
- **Endpoint:** `POST /api/paths/generate`
- **Request Body:**
```json
{
  "targetRole": "Full-Stack AI Engineer",
  "currentLevel": "Intermediate",
  "weeklyHours": 12,
  "focusArea": "Next.js & LangChain",
  "learningStyle": "Hands-on Projects",
  "priorCourses": ["JavaScript Basics", "Intro to Python"]
}
```

#### Adapt Existing Path
- **Endpoint:** `POST /api/paths/adapt`
- **Request Body:**
```json
{
  "pathId": "path-1724589000",
  "feedback": "I want more emphasis on Docker, Kubernetes and microservices."
}
```

#### Get Module Rationale (Explainable AI)
- **Endpoint:** `GET /api/paths/:id/nodes/:nodeId/why`
- **Response:**
```json
{
  "success": true,
  "nodeId": "node-1",
  "whyRecommended": "🎯 **Why this recommendation was generated for you:**\n\n1. **Target Skill Gap Closure**..."
}
```

#### Update Module Status
- **Endpoint:** `PATCH /api/paths/:id/nodes/:nodeId`
- **Request Body:** `{ "status": "completed" }` (or `"in-progress"`, `"locked"`)

---

### 5.4 AI Tutor
- **Endpoint:** `POST /api/tutor/chat`
- **Request Body:**
```json
{
  "question": "How do I implement circuit breakers in Node.js microservices?",
  "contextNode": {
    "title": "Production-Grade Implementation",
    "keyConcepts": ["Error Boundaries", "Retry Policies"]
  },
  "chatHistory": []
}
```

---

### 5.5 Quizzes
- **Fetch Quiz for Node:** `GET /api/quizzes/:nodeId`
- **Evaluate Quiz Submission:** `POST /api/quizzes/evaluate`
  - **Request Body:**
```json
{
  "quizId": "quiz-node-1",
  "answers": {
    "q-1": 0,
    "q-2": 2
  }
}
```

---

### 5.6 User Profile & Certificates
- **Fetch Profile & Radar:** `GET /api/user/profile`
- **Issue Certificate:** `POST /api/user/certificate`
  - **Request Body:** `{ "pathId": "path-webdev" }`

---

## 💾 6. Data Models & Persistence Schema

### Learning Path Schema
```typescript
interface LearningPath {
  id: string;
  title: string;
  category: string;
  description: string;
  targetLevel: string;
  estimatedHours: number;
  progressPercentage: number;
  learningStyle: 'Hands-on Projects' | 'Visual / Video' | 'Deep Theory & Docs' | 'Fast-track Bootcamp';
  createdAt: string;
  nodes: RoadmapNode[];
}

interface RoadmapNode {
  id: string;
  phase: string;
  milestoneTitle: string;
  title: string;
  description: string;
  whyRecommended: string;
  status: 'locked' | 'in-progress' | 'completed';
  estimatedHours: number;
  xpReward: number;
  prerequisites: string[];
  keyConcepts: string[];
  resources: {
    title: string;
    url: string;
    type: string;
    provider?: string;
    duration?: string;
  }[];
  project: {
    title: string;
    description: string;
    deliverables: string[];
  };
  quizId: string;
}
```

### User Profile Schema
```typescript
interface UserProfile {
  name: string;
  title: string;
  xp: number;
  level: number;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalMinutes: number;
  dailyMinutesSpent: number;
  skillsRadar: {
    skill: string;
    level: number;
    target: number;
  }[];
  certificates: Certificate[];
}

interface Certificate {
  id: string;
  title: string;
  issuedDate: string;
  score: string;
  verificationHash: string;
}
```

---

## 💻 7. Frontend Architecture & Component Hierarchy

```mermaid
graph TD
    App["App.jsx (State Manager & Active Tab Router)"]
    Navbar["Navbar.jsx (Brand, Tab Nav, Level/XP Tracker)"]
    
    App --> Navbar
    App --> Dashboard["DashboardOverview.jsx (Progress, Active Track, Milestones)"]
    App --> Assessment["SkillAssessmentForm.jsx & ConversationalIntake.jsx"]
    App --> Roadmap["RoadmapVisualizer.jsx (Phase View, Prerequisite Chains)"]
    App --> Tutor["AITutorChat.jsx (24/7 Contextual Mentor)"]
    App --> Analytics["AnalyticsDashboard.jsx (Skills Radar, Streak Calendar)"]
    App --> Certificate["CertificateView.jsx (Digital Credential Generator)"]
    
    Roadmap --> NodeModal["NodeDetailModal.jsx (Resources, Deliverables, XAI)"]
    Roadmap --> QuizModal["QuizModal.jsx (Interactive Grading & XP Award)"]
```

---

## 🛠️ 8. Installation, Configuration & Running Locally

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 1. Environment Configuration
Create or verify `.env` in the root directory:
```env
# Server Port
PORT=5000

# Google Gemini API Key
GEMINI_API_KEY="your-gemini-api-key-here"
```
*(Note: If `GEMINI_API_KEY` is omitted or invalid, LearnCraft AI automatically operates using its built-in Smart Local AI engine).*

### 2. Install Dependencies
```bash
# Root dependencies
npm install

# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 3. Run the Full Stack
From the project root:
```bash
npm run dev
```

The application will be accessible at:
- **Frontend App:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000](http://localhost:5000)
- **API Health:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## ❓ 9. Troubleshooting & FAQ

#### Q1: What happens if Gemini API experiences rate limits or network issues?
> **Answer:** The backend uses an automatic fallback mechanism. If Gemini encounters rate limits or errors, the local AI heuristic engine generates structured roadmaps, explanations, and responses seamlessly without breaking user experience.

#### Q2: Where is user progress and custom roadmaps stored?
> **Answer:** Data is persistently stored in `backend/data/db.json`. You can reset the dataset to initial seeds by deleting the file or calling `store.resetData()`.

#### Q3: How do I add new predefined skill domains?
> **Answer:** Add target roles and keywords in `backend/services/aiService.js` under the `analyzeLearnerIntake` and `generateLearningPath` functions.
