# 🚀 LearnCraft AI — AI-Powered Personalized Learning Path & Career Accelerator

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Deployment: Vercel Ready](https://img.shields.io/badge/Deploy-Vercel_Ready-000000?logo=vercel&logoColor=white)](https://vercel.com)

> **LearnCraft AI** is an intelligent, full-stack career acceleration platform that synthesizes ambiguous learning goals into tailored, 4-phase milestone roadmaps. Built with Explainable AI (XAI), milestone-driven portfolio projects, prerequisite dependency tracking, a 24/7 contextual AI Tutor, interactive knowledge verification quizzes, gamified XP progression, and a resilient Dual-AI engine.

---

## 📑 Table of Contents

1. [🌟 Problem Statement & Solution](#-problem-statement--solution)
2. [✨ Key Features](#-key-features)
3. [🏗️ High-Level System Architecture](#-high-level-system-architecture)
4. [⚡ Dual AI Engine Architecture](#-dual-ai-engine-architecture)
5. [🛠️ Tech Stack](#-tech-stack)
6. [📂 Repository Structure](#-repository-structure)
7. [🚀 Quickstart & Installation](#-quickstart--installation)
8. [⚙️ Environment Configuration](#-environment-configuration)
9. [🏃 Running the Application](#-running-the-application)
10. [📡 Comprehensive REST API Reference](#-comprehensive-rest-api-reference)
11. [💻 User Interface & Application Modules](#-user-interface--application-modules)
12. [☁️ Deployment (Vercel Serverless & Docker)](#-deployment-vercel-serverless--docker)
13. [👥 Team & License](#-team--license)

---

## 🌟 Problem Statement & Solution

### The Problem
Traditional online education platforms offer endless catalogs of thousands of disconnected courses. Learners struggle with:
- **Decision Paralysis & Information Overload:** Unsure of which order to learn technologies.
- **Lack of Prerequisite Mapping:** Jumping into advanced frameworks without foundational mastery.
- **Abstract Theory Without Output:** Missing real-world portfolio deliverables.
- **Black-Box AI Suggestions:** Recommendations lack transparent reasoning on *why* a topic is required.

### The Solution: LearnCraft AI
LearnCraft AI transforms career aspirations into an actionable, dynamic roadmap:
1. **Conversational Intake:** Diagnoses current proficiency, weekly time budget, and learning preferences (*Hands-on*, *Visual/Video*, *Deep Theory*, *Fast-track Bootcamp*).
2. **Structured 4-Phase Roadmaps:** Breaks curricula into Foundations, Core Implementation, AI Integration, and Production Capstone with strict prerequisite chains.
3. **Explainable AI (XAI):** Provides transparent rationale for every milestone explaining target skill gaps, industry demand, and learning style alignment.
4. **Contextual 24/7 AI Tutor:** Context-aware mentor providing typed code examples, ELI5 analogies, mock interview questions, and coding challenges.
5. **Knowledge Checks & Digital Credentials:** Multi-choice quizzes with instant grading, XP rewards, level progression, and verifiable completion certificates.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 💬 **Conversational Goal Discovery** | Natural language chat interface with NLP extraction of target roles, baseline skills, weekly hours, and learning style. |
| 📋 **Multi-Factor Assessment Form** | Alternative guided assessment form with instant skill-gap diagnosis and customizable parameters. |
| 🗺️ **Milestone Roadmap Generator** | 4-Phase learning tracks with prerequisite graph links, estimated durations, and portfolio project deliverables. |
| 💡 **Explainable AI (XAI)** | Instant breakdown on *"Why this was recommended"* detailing pedagogical rationale and market relevance. |
| 🔄 **Dynamic Adaptive Engine** | Real-time roadmap regeneration based on direct learner natural language feedback or schedule changes. |
| 🤖 **24/7 Contextual AI Tutor Lab** | Interactive code mentor with 4 pre-engineered query modes (Production Code, Mock Interview, ELI5 Analogy, Coding Challenge). |
| 🧪 **Dynamic Knowledge Checks** | Module-specific quizzes with instant scoring, answer explanations, and automated XP rewards. |
| 📊 **Skill Radar & Analytics Dashboard** | 6-Axis visual radar chart (Recharts) comparing current proficiency vs. target competency + learning streak tracking. |
| 🏆 **Verifiable Digital Certificates** | Cryptographically signed digital certificates with verification hashes upon completing milestone tracks. |
| 🔐 **Multi-User Auth & Demo Mode** | Full registration, login, 1-click Demo learner (`Alex Morgan`), and multi-account switcher with user-scoped data. |
| 🛡️ **Zero-Downtime Dual AI Engine** | Seamless failover from Google Gemini 2.5 Flash to the built-in Smart Local AI engine if offline or rate-limited. |

---

## 🏗️ High-Level System Architecture

```mermaid
graph TD
    Client["Frontend SPA (React 18 + Vite + Tailwind CSS)"]
    Gateway["Express.js API Gateway (Port 5000)"]
    
    subgraph "Backend Architecture"
        AuthRouter["/api/auth (Register, Login, Demo, Switcher)"]
        IntakeRouter["/api/intake (Conversational Profiler)"]
        PathsRouter["/api/paths (Milestone Roadmap Engine)"]
        TutorRouter["/api/tutor (Contextual AI Mentor)"]
        QuizRouter["/api/quizzes (Dynamic Knowledge Checks)"]
        UserRouter["/api/user (Profile, Radar & Certificates)"]
        
        AIService["AI Engine (services/aiService.js)"]
        DataStore["Persistence Layer (db/store.js -> data/db.json)"]
    end
    
    subgraph "Intelligence & Persistence"
        Gemini["Google Gemini 2.5 Flash API"]
        LocalAI["Smart Local Rule & Heuristic Engine"]
        Cache["15-Min In-Memory TTL Response Cache"]
    end

    Client -->|REST API Requests| Gateway
    Gateway --> AuthRouter
    Gateway --> IntakeRouter
    Gateway --> PathsRouter
    Gateway --> TutorRouter
    Gateway --> QuizRouter
    Gateway --> UserRouter
    
    AuthRouter --> DataStore
    IntakeRouter --> AIService
    PathsRouter --> AIService
    PathsRouter --> DataStore
    TutorRouter --> AIService
    QuizRouter --> AIService
    QuizRouter --> DataStore
    UserRouter --> DataStore
    
    AIService --> Cache
    Cache -->|Cache Miss| Gemini
    Gemini -.->|Timeout / Fallback| LocalAI
```

---

## ⚡ Dual AI Engine Architecture

LearnCraft AI guarantees **100% uptime and instant interactivity** using a resilient dual-tier pipeline:

```mermaid
flowchart LR
    Request[User Request] --> CacheCheck{Cache Hit? <15m}
    CacheCheck -- Yes --> ReturnCache[Return Instant Response <5ms]
    CacheCheck -- No --> KeyCheck{GEMINI_API_KEY Available?}
    KeyCheck -- Yes --> CallGemini[Call Gemini 2.5 Flash with 7.5s Timeout]
    CallGemini -- Success --> SaveCache[Save to Cache] --> ReturnResponse[Return Generative AI Output]
    CallGemini -- Timeout / Rate Limit / Error --> LocalFallback[Activate Smart Local AI Engine]
    KeyCheck -- No --> LocalFallback
    LocalFallback --> SaveCache --> ReturnResponse
```

1. **Google Gemini 2.5 Flash:** Generates deep contextual reasoning, tailored roadmaps, customized quizzes, and real-time coding mentoring.
2. **Smart Local Heuristic Engine:** Offline deterministic AI engine that synthesizes complete roadmaps, explanations, quizzes, and tutor responses without requiring an active API key or internet access.
3. **In-Memory TTL Response Cache:** 15-minute response cache eliminating redundant API roundtrips for repeated prompts and roadmap nodes.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) + Custom Glassmorphic Design System
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts & Visualizations:** [Recharts](https://recharts.org/) (Radar & Area Charts)
- **Effects:** [Canvas-Confetti](https://www.npmjs.com/package/canvas-confetti)
- **HTTP Client:** Fetch API with centralized client layer (`src/api.js`)

### Backend
- **Runtime:** [Node.js](https://nodejs.org/) (v18+)
- **Web Framework:** [Express.js 4](https://expressjs.com/)
- **Generative AI SDK:** [`@google/generative-ai`](https://www.npmjs.com/package/@google/generative-ai) (`gemini-2.5-flash`)
- **Security & Utilities:** `cors`, `dotenv`, `concurrently`
- **Data Persistence:** Lightweight JSON Store with user scoping and automatic fallback for read-only serverless environments (`/tmp`).

---

## 📂 Repository Structure

```
learn_craft_ai/
├── .env.example                 # Sample environment variables
├── package.json                 # Monorepo management scripts
├── vercel.json                  # Vercel serverless deployment configuration
├── DOCUMENTATION.md             # In-depth technical specification
├── DOCUMENTATION.html           # Standalone HTML formatted documentation
├── DOCUMENTATION.pdf            # PDF version of system documentation
├── README.md                    # Project overview and quickstart guide
│
├── api/
│   └── index.js                 # Vercel Serverless Function entrypoint
│
├── backend/                     # Express.js REST API Backend
│   ├── data/
│   │   └── db.json              # Local JSON database file
│   ├── db/
│   │   └── store.js             # Data access layer, seed data & user scoping
│   ├── routes/
│   │   ├── auth.js              # Authentication (register, login, demo, switcher)
│   │   ├── intake.js            # Conversational profiling endpoints
│   │   ├── paths.js             # Learning paths CRUD, progress & adaptation
│   │   ├── quizzes.js           # Dynamic quiz retrieval & evaluation
│   │   ├── tutor.js             # 24/7 Contextual AI Tutor chat
│   │   └── user.js              # User profile, skills radar & certificates
│   ├── services/
│   │   └── aiService.js         # Gemini 2.5 Flash client & Local AI fallback engine
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express app entrypoint & middleware
│
└── frontend/                    # React 18 + Vite Single Page Application
    ├── index.html               # HTML entry shell
    ├── package.json             # Frontend dependencies
    ├── vite.config.js           # Vite dev server & API proxy
    ├── tailwind.config.js       # Design tokens & color palette
    └── src/
        ├── App.jsx              # Main application shell, state & tab router
        ├── api.js               # Centralized REST API client
        ├── index.css            # Custom CSS animations & Tailwind utilities
        └── components/
            ├── LandingPage.jsx          # Public showcase & interactive product tour
            ├── AuthModal.jsx            # Sign In, Sign Up & Account Switcher modal
            ├── Navbar.jsx               # Navigation bar with XP/level badges & profile
            ├── DashboardOverview.jsx    # Home dashboard, statistics & active tracks
            ├── SkillAssessmentForm.jsx  # Multi-factor manual & AI intake form
            ├── ConversationalIntake.jsx # Natural language conversational assistant
            ├── RoadmapVisualizer.jsx    # 4-Phase milestone roadmap tree visualizer
            ├── NodeDetailModal.jsx      # Module deep-dive, resources & deliverables
            ├── AITutorChat.jsx          # 24/7 Context-aware AI mentor chat lab
            ├── QuizModal.jsx            # Interactive quiz modal with instant grading
            ├── AnalyticsDashboard.jsx   # 6-Axis radar chart & streak calendar
            └── CertificateView.jsx      # Digital certificate generator & verification
```

---

## 🚀 Quickstart & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/bishwa2005/learn_craft_ai.git
cd learn_craft_ai
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in the project root:
```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On macOS / Linux
cp .env.example .env
```

Edit `.env` to supply your Google Gemini API key (optional — if omitted, LearnCraft AI automatically operates using its built-in Smart Local AI engine):
```env
PORT=5000
GEMINI_API_KEY="your-gemini-api-key-here"
```

### 3. One-Click Dependency Setup
Run the setup script from the root directory to install all dependencies across the workspace:
```bash
npm run setup
```
*(Or install separately with `npm install`, `cd backend && npm install`, `cd ../frontend && npm install`).*

---

## 🏃 Running the Application

### Option A: Simultaneous Dev Mode (Recommended)
From the project root directory, launch both backend and frontend concurrently:
```bash
npm run dev
```

### Option B: Separate Terminals

#### Terminal 1 — Backend API Server (Port 5000)
```bash
cd backend
npm start
```
*Backend API runs at: `http://localhost:5000`*

#### Terminal 2 — Frontend Dev Server (Port 3000)
```bash
cd frontend
npm run dev
```
*Frontend Application runs at: `http://localhost:3000`*

---

## 📡 Comprehensive REST API Reference

**Base URL:** `http://localhost:5000`

### 1. Authentication (`/api/auth`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user profile (`name`, `email`, `password`, `targetRole`, `experienceLevel`). |
| `POST` | `/api/auth/login` | Authenticate user with email/username and password. |
| `POST` | `/api/auth/demo-login` | Instant 1-click login as Demo Learner (**Alex Morgan**). |
| `GET` | `/api/auth/users` | List available user profiles for instant account switching. |
| `GET` | `/api/auth/me` | Fetch active user profile from header `x-user-id` or query. |

### 2. Conversational Intake (`/api/intake`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/intake/chat` | Natural language goal discovery. Returns conversational response and extracted profile parameters. |

### 3. Learning Paths (`/api/paths`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/paths` | Fetch all learning trajectories for the current user. |
| `GET` | `/api/paths/:id` | Fetch specific learning path by ID. |
| `POST` | `/api/paths/generate` | Generate a new 4-phase milestone roadmap using Gemini or Local AI. |
| `POST` | `/api/paths/adapt` | Adapt and regenerate roadmap milestones based on natural language feedback. |
| `GET` | `/api/paths/:id/nodes/:nodeId/why` | Fetch Explainable AI (XAI) rationale for a specific module. |
| `PATCH`| `/api/paths/:id/nodes/:nodeId` | Update module status (`in-progress`, `completed`), calculate progress, and award XP. |

### 4. Contextual AI Tutor (`/api/tutor`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/tutor/chat` | Submit a question to the AI Tutor anchored to the current module context. |

### 5. Knowledge Quizzes (`/api/quizzes`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/quizzes/:nodeId` | Fetch dynamic multiple-choice knowledge check for a module. |
| `POST` | `/api/quizzes/evaluate` | Submit answers for evaluation, calculate score, unlock next node, and award XP. |

### 6. User Profile & Certificates (`/api/user`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/user/profile` | Retrieve user profile, XP, streak, and 6-axis skill radar metrics. |
| `PATCH`| `/api/user/profile` | Update profile attributes or target competencies. |
| `POST` | `/api/user/certificate` | Issue cryptographically verified digital completion certificate with SHA-256 hash. |

### 7. Health Check
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns server status and active AI engine (`Google Gemini API` or `Local AI Engine`). |

---

## 💻 User Interface & Application Modules

1. **Landing Page:** Interactive public showcase featuring live product previews, feature highlights, FAQs, and a 1-click Demo launch.
2. **Dashboard Overview:** Displays overall progress, active roadmap tracks, daily learning streak, level progress bar, and quick actions.
3. **Conversational & Form Intake:** Dual-mode goal discovery providing natural language chat or structured inputs.
4. **Interactive Roadmap Tree:** Visualized 4-Phase milestone graph with status badges (*Locked*, *In Progress*, *Completed*), prerequisite dependencies, and project deliverables.
5. **Node Deep Dive Modal:** Complete curriculum details, curated documentation/video links, project specifications, and the Explainable AI (*"Why Recommended"*) panel.
6. **24/7 Contextual AI Tutor:** Dedicated coding lab with real-time markdown rendering, syntax highlighting, and 4 quick-action prompt buttons.
7. **Interactive Quiz Modal:** Timed knowledge checks with real-time feedback, detailed explanations, and level progression celebrations.
8. **Skills Radar Analytics:** 6-axis Recharts radar chart comparing current capability vs. target industry level, study time graphs, and activity metrics.
9. **Digital Certificate Studio:** Generates professional certificates with verifiable hashes, grade breakdown, and printable export.

---

## ☁️ Deployment (Vercel Serverless & Docker)

### Deploying to Vercel
The repository includes a ready-to-deploy `vercel.json` and serverless bridge `api/index.js`:

1. Push your repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Set Environment Variable in Vercel Project Settings:
   - `GEMINI_API_KEY`: *(Optional)* Your Google Gemini API Key.
4. Click **Deploy**. Vercel will automatically build the React Vite frontend and route `/api/*` requests to the Express serverless function.

---

## 👥 Team & License

Developed for the **HCL AI Hackathon 2026** by team **LearnCraft AI**.

Licensed under the [MIT License](LICENSE).
