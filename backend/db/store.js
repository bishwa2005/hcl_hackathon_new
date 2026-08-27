const fs = require('fs');
const path = require('path');

let inMemoryData = null;
let DB_DIR = path.join(__dirname, '..', 'data');
let DB_FILE = path.join(DB_DIR, 'db.json');

// Ensure directory exists safely
try {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
} catch (e) {
  // Read-only filesystem fallback (e.g. Vercel serverless /tmp)
  DB_DIR = path.join('/tmp', 'learncraft-data');
  DB_FILE = path.join(DB_DIR, 'db.json');
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
  } catch (err) {}
}

const defaultDemoUser = {
  id: "user_demo_alex",
  name: "Alex Morgan",
  email: "alex@learncraft.ai",
  password: "password123",
  title: "Aspiring AI Full-Stack Developer",
  targetRole: "AI Full-Stack Developer",
  experienceLevel: "Intermediate",
  learningStyle: "Hands-on Projects",
  xp: 850,
  level: 3,
  streakDays: 6,
  lastActiveDate: new Date().toISOString().split('T')[0],
  dailyGoalMinutes: 30,
  dailyMinutesSpent: 22,
  avatarColor: "indigo",
  skillsRadar: [
    { skill: "Frontend", level: 75, target: 90 },
    { skill: "Backend", level: 60, target: 85 },
    { skill: "AI / Prompting", level: 50, target: 80 },
    { skill: "Databases", level: 65, target: 85 },
    { skill: "DevOps", level: 40, target: 70 },
    { skill: "Security", level: 45, target: 75 }
  ],
  certificates: [
    {
      id: "CERT-WDEV-8841",
      title: "Modern Full-Stack Engineering Fundamentals",
      issuedDate: "2026-08-10",
      score: "98%",
      verificationHash: "0x89f4b321c83a9c"
    }
  ]
};

const defaultPaths = [
  {
    id: "path-webdev",
    userId: "user_demo_alex",
    title: "Full-Stack Web Engineering & Modern AI",
    category: "Software Development",
    description: "Master modern React, Node.js backend architectures, RESTful APIs, databases, and embedded AI workflows.",
    targetLevel: "Intermediate to Advanced",
    estimatedHours: 45,
    progressPercentage: 40,
    createdAt: "2026-08-01",
    nodes: [
      {
        id: "node-1",
        title: "Modern JavaScript (ES6+) & TypeScript Basics",
        phase: "Phase 1: Foundations",
        description: "Async/await, promises, functional methods, modules, type safety, and modern tooling.",
        status: "completed",
        estimatedHours: 6,
        xpReward: 100,
        keyConcepts: ["Async/Await", "TypeScript Interfaces", "Modules", "Closures"],
        resources: [
          { title: "MDN JS Guide", url: "https://developer.mozilla.org", type: "Documentation" },
          { title: "TypeScript Handbook", url: "https://typescriptlang.org", type: "Docs" }
        ],
        quizId: "quiz-node-1"
      },
      {
        id: "node-2",
        title: "React 19 & Component Architecture",
        phase: "Phase 1: Foundations",
        description: "Hooks, state management, memoization, custom hooks, dynamic rendering, and styling patterns.",
        status: "completed",
        estimatedHours: 8,
        xpReward: 150,
        keyConcepts: ["useState/useEffect", "Custom Hooks", "Context API", "Component Lifecycle"],
        resources: [
          { title: "React Official Docs", url: "https://react.dev", type: "Docs" },
          { title: "Interactive React Scenarios", url: "https://react.dev/learn", type: "Tutorial" }
        ],
        quizId: "quiz-node-2"
      },
      {
        id: "node-3",
        title: "Node.js REST API & Database Integration",
        phase: "Phase 2: Core Backend",
        description: "Build robust Express APIs, authentication middleware, error handling, ORM/querying, and SQLite.",
        status: "in-progress",
        estimatedHours: 10,
        xpReward: 200,
        keyConcepts: ["Express Middleware", "REST Endpoints", "SQLite / PostgreSQL", "JWT Auth"],
        resources: [
          { title: "Express.js Guide", url: "https://expressjs.com", type: "Documentation" },
          { title: "RESTful API Best Practices", url: "https://restfulapi.net", type: "Guide" }
        ],
        quizId: "quiz-node-3"
      },
      {
        id: "node-4",
        title: "LLM API Integration & RAG Workflows",
        phase: "Phase 3: AI Integration",
        description: "Connect Gemini/OpenAI APIs, prompt engineering, vector embeddings, context window management, and fallback handlers.",
        status: "locked",
        estimatedHours: 12,
        xpReward: 250,
        keyConcepts: ["Gemini API", "Prompt Engineering", "Vector Search", "AI Chat Agents"],
        resources: [
          { title: "Google Gemini AI SDK", url: "https://ai.google.dev", type: "Docs" },
          { title: "Prompt Design Strategies", url: "https://ai.google.dev/docs", type: "Guide" }
        ],
        quizId: "quiz-node-4"
      },
      {
        id: "node-5",
        title: "Full-Stack AI Capstone Project",
        phase: "Phase 4: Production Deployment",
        description: "Deploy production-grade full-stack app with containerization, CI/CD, performance monitoring, and domain integration.",
        status: "locked",
        estimatedHours: 9,
        xpReward: 300,
        keyConcepts: ["Docker", "Vercel / Render Deployment", "Logging & Security", "Performance Tuning"],
        resources: [
          { title: "Deploying Full-Stack Apps", url: "https://vercel.com/docs", type: "Guide" }
        ],
        quizId: "quiz-node-5"
      }
    ]
  },
  {
    id: "path-aiml",
    userId: "user_demo_alex",
    title: "AI & Machine Learning Engineering Specialist",
    category: "Artificial Intelligence",
    description: "From Python fundamentals and mathematical prerequisites to deep learning, Transformer architectures, and LLM fine-tuning.",
    targetLevel: "Beginner to Advanced",
    estimatedHours: 60,
    progressPercentage: 15,
    createdAt: "2026-08-05",
    nodes: [
      {
        id: "node-ml-1",
        title: "Python for Data & Linear Algebra Foundations",
        phase: "Phase 1: Math & Code",
        description: "NumPy, Pandas, Matrix operations, Vector calculus, and data manipulation.",
        status: "completed",
        estimatedHours: 8,
        xpReward: 100,
        keyConcepts: ["NumPy Arrays", "Pandas DataFrames", "Dot Products", "Eigenvalues"],
        resources: [{ title: "NumPy Documentation", url: "https://numpy.org", type: "Docs" }],
        quizId: "quiz-node-ml-1"
      },
      {
        id: "node-ml-2",
        title: "Supervised & Unsupervised ML Algorithms",
        phase: "Phase 1: Machine Learning",
        description: "Regression, Decision Trees, SVMs, K-Means Clustering, and Evaluation Metrics.",
        status: "in-progress",
        estimatedHours: 12,
        xpReward: 180,
        keyConcepts: ["Scikit-Learn", "Gradient Descent", "Cross-Validation", "Confusion Matrix"],
        resources: [{ title: "Scikit-Learn User Guide", url: "https://scikit-learn.org", type: "Docs" }],
        quizId: "quiz-node-ml-2"
      },
      {
        id: "node-ml-3",
        title: "Deep Learning & PyTorch Architectures",
        phase: "Phase 2: Deep Learning",
        description: "Neural Networks, Backpropagation, CNNs, RNNs, PyTorch Tensors, and GPU acceleration.",
        status: "locked",
        estimatedHours: 15,
        xpReward: 220,
        keyConcepts: ["PyTorch Modules", "Loss Functions", "Optimizers (AdamW)", "TensorBoard"],
        resources: [{ title: "PyTorch Tutorials", url: "https://pytorch.org/tutorials", type: "Tutorial" }],
        quizId: "quiz-node-ml-3"
      },
      {
        id: "node-ml-4",
        title: "Transformers, Attention & LLMs",
        phase: "Phase 3: Generative AI",
        description: "Self-attention mechanism, Multi-head attention, Hugging Face Transformers, and Fine-tuning techniques (LoRA/QLoRA).",
        status: "locked",
        estimatedHours: 15,
        xpReward: 300,
        keyConcepts: ["Attention Mechanism", "Hugging Face", "LoRA Fine-tuning", "Quantization"],
        resources: [{ title: "Hugging Face Course", url: "https://huggingface.co/course", type: "Course" }],
        quizId: "quiz-node-ml-4"
      }
    ]
  }
];

const defaultQuizzes = {
  "quiz-node-1": {
    nodeId: "node-1",
    title: "Modern JS & TypeScript Knowledge Check",
    questions: [
      {
        id: "q1",
        question: "What is the primary difference between `const` and `let` in ES6?",
        options: [
          "`const` creates global variables, `let` creates local ones",
          "`const` variable references cannot be reassigned after declaration",
          "`let` cannot be used inside loops",
          "`const` automatically freezes nested objects"
        ],
        correctIndex: 1,
        explanation: "`const` prevents reassignment of the variable identifier, whereas `let` allows reassigning new values."
      },
      {
        id: "q2",
        question: "Which array method returns a new array with elements that satisfy a condition?",
        options: ["forEach()", "map()", "filter()", "reduce()"],
        correctIndex: 2,
        explanation: "`filter()` evaluates a predicate function for each element and returns a new array containing matching elements."
      },
      {
        id: "q3",
        question: "How does `async/await` interact with JavaScript Promises?",
        options: [
          "It runs code in a separate multi-threaded OS process",
          "It is syntactic sugar built on top of Promises for cleaner asynchronous code",
          "It replaces the event loop entirely",
          "It only works with XMLHttpRequests"
        ],
        correctIndex: 1,
        explanation: "`async/await` allows writing asynchronous Promise-based code using synchronous-like syntax."
      }
    ]
  },
  "quiz-node-2": {
    nodeId: "node-2",
    title: "React 19 Hooks & State Assessment",
    questions: [
      {
        id: "q1",
        question: "When does the callback passed to `useEffect` run by default when no dependency array is supplied?",
        options: [
          "Only once when the component mounts",
          "After every single render of the component",
          "Never, unless manually triggered",
          "Only when props change"
        ],
        correctIndex: 1,
        explanation: "Without a dependency array `[]`, `useEffect` executes after every component render."
      },
      {
        id: "q2",
        question: "What is the purpose of the `useCallback` hook in React?",
        options: [
          "To cache the result of an expensive calculation",
          "To memoize a callback function instance between renders",
          "To handle HTTP fetch requests",
          "To sync state directly with localStorage"
        ],
        correctIndex: 1,
        explanation: "`useCallback` returns a memoized version of the callback function that only changes when one of its dependencies changes."
      }
    ]
  },
  "quiz-node-3": {
    nodeId: "node-3",
    title: "Express Backend & API Security Test",
    questions: [
      {
        id: "q1",
        question: "In Express.js, what is the role of the `next()` function inside middleware?",
        options: [
          "It restarts the server",
          "It passes control to the next middleware function in the stack",
          "It closes the HTTP response immediately",
          "It parses JSON payload body"
        ],
        correctIndex: 1,
        explanation: "Calling `next()` invokes the next middleware function in the pipeline."
      },
      {
        id: "q2",
        question: "Which HTTP header is commonly used to send JWT bearer tokens?",
        options: ["Content-Type", "Authorization", "Accept", "X-Requested-With"],
        correctIndex: 1,
        explanation: "JWTs are typically transmitted in the `Authorization` header using the `Bearer <token>` format."
      }
    ]
  }
};

const initialData = {
  users: [defaultDemoUser],
  user: defaultDemoUser, // backwards compatibility
  paths: defaultPaths,
  quizzes: defaultQuizzes
};

function loadData() {
  if (inMemoryData) return inMemoryData;
  try {
    if (!fs.existsSync(DB_FILE)) {
      saveData(initialData);
      return initialData;
    }
    const content = fs.readFileSync(DB_FILE, 'utf8');
    inMemoryData = JSON.parse(content);
    
    // Ensure users array exists
    if (!inMemoryData.users || !Array.isArray(inMemoryData.users) || inMemoryData.users.length === 0) {
      inMemoryData.users = inMemoryData.user ? [inMemoryData.user] : [defaultDemoUser];
      if (!inMemoryData.users[0].id) {
        inMemoryData.users[0].id = "user_demo_alex";
        inMemoryData.users[0].email = "alex@learncraft.ai";
      }
    }
    
    // Ensure backwards compatibility link
    if (!inMemoryData.user) {
      inMemoryData.user = inMemoryData.users[0];
    }
    
    return inMemoryData;
  } catch (err) {
    console.error("Error reading db file, using initial data:", err.message);
    inMemoryData = initialData;
    return initialData;
  }
}

function saveData(data) {
  inMemoryData = data;
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.warn("Could not persist to disk, keeping in memory:", err.message);
  }
}

// User Helpers
function getUsers() {
  const db = loadData();
  return db.users || [];
}

function getUserById(userId) {
  const db = loadData();
  if (!userId) return db.users[0] || db.user;
  return db.users.find(u => u.id === userId) || (db.user?.id === userId ? db.user : null) || db.users[0];
}

function getUserByEmail(email) {
  const db = loadData();
  if (!email) return null;
  const cleanEmail = email.trim().toLowerCase();
  return db.users.find(u => u.email && u.email.toLowerCase() === cleanEmail);
}

function createUser(userData) {
  const db = loadData();
  const userId = `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  
  const skillCategory = userData.targetRole || "Full-Stack Developer";
  
  // Custom radar according to role
  let initialRadar = [
    { skill: "Core Fundamentals", level: 40, target: 85 },
    { skill: "Applied Logic & Code", level: 35, target: 90 },
    { skill: "System Architecture", level: 25, target: 80 },
    { skill: "AI Tools & Prompting", level: 50, target: 85 },
    { skill: "Databases & Storage", level: 30, target: 75 },
    { skill: "Security & Testing", level: 20, target: 70 }
  ];

  if (skillCategory.toLowerCase().includes('ai') || skillCategory.toLowerCase().includes('machine')) {
    initialRadar = [
      { skill: "Python & Math", level: 50, target: 95 },
      { skill: "Data Engineering", level: 35, target: 85 },
      { skill: "PyTorch & Deep Learning", level: 25, target: 90 },
      { skill: "LLMs & RAG", level: 40, target: 95 },
      { skill: "Model Optimization", level: 20, target: 80 },
      { skill: "MLOps & Deploy", level: 25, target: 75 }
    ];
  } else if (skillCategory.toLowerCase().includes('cloud') || skillCategory.toLowerCase().includes('devops')) {
    initialRadar = [
      { skill: "Cloud Services (AWS/GCP)", level: 45, target: 90 },
      { skill: "Docker & Kubernetes", level: 30, target: 85 },
      { skill: "CI/CD Automation", level: 35, target: 85 },
      { skill: "Infrastructure as Code", level: 20, target: 80 },
      { skill: "Observability & SRE", level: 25, target: 75 },
      { skill: "Cloud Security", level: 30, target: 80 }
    ];
  }

  const newUser = {
    id: userId,
    name: userData.name || "New Learner",
    email: (userData.email || "").trim().toLowerCase(),
    password: userData.password || "password123",
    title: `Aspiring ${userData.targetRole || 'Software Engineer'}`,
    targetRole: userData.targetRole || 'Full-Stack Developer',
    experienceLevel: userData.experienceLevel || 'Beginner',
    learningStyle: userData.learningStyle || 'Hands-on Projects',
    xp: 0,
    level: 1,
    streakDays: 1,
    lastActiveDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 30,
    dailyMinutesSpent: 0,
    avatarColor: userData.avatarColor || 'indigo',
    skillsRadar: initialRadar,
    certificates: []
  };

  db.users.unshift(newUser);
  db.user = newUser; // Set as active
  saveData(db);

  return newUser;
}

function updateUser(userId, updates) {
  const db = loadData();
  const index = db.users.findIndex(u => u.id === userId);
  if (index !== -1) {
    db.users[index] = { ...db.users[index], ...updates };
    if (db.user && db.user.id === userId) {
      db.user = db.users[index];
    }
    saveData(db);
    return db.users[index];
  } else if (db.user) {
    db.user = { ...db.user, ...updates };
    saveData(db);
    return db.user;
  }
  return null;
}

// User-specific Paths
function getUserPaths(userId) {
  const db = loadData();
  if (!userId) return db.paths;
  const userPaths = db.paths.filter(p => p.userId === userId);
  if (userPaths.length === 0 && userId === "user_demo_alex") {
    return db.paths;
  }
  return userPaths;
}

module.exports = {
  loadData,
  saveData,
  getUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  getUserPaths,
  defaultDemoUser
};
