# 🚀 LearnCraft AI — AI-Powered Personalized Learning Path Recommender

> An intelligent, conversational learning assistant that designs tailored, milestone-driven career roadmaps with prerequisite chains, portfolio project deliverables, explainable AI recommendations, and an interactive 24/7 AI Tutor.

---

## 📌 Problem Statement & Overview

Online learning platforms offer thousands of disjointed courses, yet learners struggle to find the right sequence of resources suited to their individual background, available time, and career aspirations.

**LearnCraft AI** bridges this gap by:
1. **Understanding the learner** through conversational natural language intake & multi-factor profiling.
2. **Diagnosing skill gaps** and mapping out prerequisite dependency chains.
3. **Generating structured 4-phase milestone roadmaps** complete with curated courses, practical portfolio deliverables, and knowledge verification quizzes.
4. **Providing Explainable AI ("Why this was recommended")** so learners understand the pedagogical rationale behind each recommendation.
5. **Adapting continuously** based on quiz performance, module completion, and learner feedback.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 💬 **Conversational Goal Discovery** | Natural language chat interface that extracts target roles, current proficiency, weekly time, and learning preferences. |
| ⚙️ **Learner Profiling Engine** | Captures baseline skills, learning styles (*Hands-on*, *Visual/Video*, *Deep Theory*, *Fast-track Bootcamp*), and prior completed courses. |
| 🗺️ **Milestone Roadmap Generator** | Structured 4-phase learning paths with prerequisite chains, estimated durations, and portfolio project deliverables. |
| 💡 **Explainable AI Recommendations** | Instant breakdowns explaining *why* a topic was recommended for your specific skill gap and career target. |
| 🤖 **Contextual AI Tutor Lab** | Real-time mentor with code highlighting, ELI5 analogies, mock interview questions, and hands-on coding challenges. |
| 🔄 **Adaptive Learning Engine** | Dynamically adapts and regenerates roadmap milestones based on direct feedback and learner pace. |
| 📊 **Progress & Skill Radar Analytics** | Visualizes curriculum mastery, active learning streaks, time tracking, and skill gap closure. |
| 🏆 **Verifiable Certificates & XP** | Interactive quizzes with instant grading, XP rewards, level progression, and verifiable completion certificates. |

---

## 🛠️ Architecture & Tech Stack

```
learn_craft_ai/
├── backend/                  # Node.js Express API Engine
│   ├── data/                 # JSON Database store
│   ├── routes/               # Modular API routes (intake, paths, tutor, quizzes, user)
│   ├── services/             # Google Gemini AI & Smart Local AI Engine
│   └── server.js             # Express application entry point
├── frontend/                 # Modern React 18 + Vite Web App
│   ├── src/
│   │   ├── components/       # UI Components (Intake, Roadmap, Tutor, Analytics, Modals)
│   │   ├── api.js            # API client layer
│   │   ├── App.jsx           # Master application container
│   │   └── index.css         # Custom design system & Tailwind styling
│   └── vite.config.js        # Vite build & proxy configuration
```

### Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS v3, Lucide Icons, Recharts, Canvas-Confetti
- **Backend**: Node.js, Express, CORS, Dotenv
- **AI Engine**: Google Gemini API (`gemini-2.5-flash`) with resilient instant local AI fallback engine

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### 1. Clone the Repository
```bash
git clone https://github.com/bishwa2005/learn_craft_ai.git
cd learn_craft_ai
```

### 2. Install Dependencies

#### Install Backend Dependencies:
```bash
cd backend
npm install
```

#### Install Frontend Dependencies:
```bash
cd ../frontend
npm install
```

---

## 🏃 Running the Application

To run the full stack, start both the backend server and frontend development server in separate terminal windows:

### Terminal 1: Backend Server (Port 5000)
```bash
cd backend
npm start
```
*Backend runs on `http://localhost:5000`*

### Terminal 2: Frontend Dev Server (Port 3000)
```bash
cd frontend
npm run dev
```
*Frontend runs on `http://localhost:3000`*

---

## 🌐 API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/intake/chat` | Conversational goal discovery & profile extraction |
| `GET` | `/api/paths` | Fetch all saved learning trajectories |
| `POST` | `/api/paths/generate` | Generate a new personalized milestone roadmap |
| `POST` | `/api/paths/adapt` | Adapt existing roadmap based on learner feedback |
| `GET` | `/api/paths/:id/nodes/:nodeId/why` | Explainable AI rationale for a specific module |
| `PATCH`| `/api/paths/:id/nodes/:nodeId` | Update module progress & award XP |
| `POST` | `/api/tutor/chat` | Contextual AI Tutor query & code assistance |
| `GET` | `/api/quizzes/:nodeId` | Fetch dynamic knowledge check quiz |
| `POST` | `/api/quizzes/evaluate` | Evaluate quiz submission and award XP |
| `GET` | `/api/user/profile` | Fetch learner profile, skills radar & streak |
| `POST` | `/api/user/certificate` | Issue verified completion certificate |

---

## 📄 License & Team
Developed for **HCL AI Hackathon 2026** by team **LearnCraft AI**.
Licensed under the [MIT License](LICENSE).
"# hcl_hackathon_new" 
