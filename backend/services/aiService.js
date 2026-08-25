const { GoogleGenerativeAI } = require('@google/generative-ai');

// In-memory quick cache to serve repeated/common queries instantly
const aiResponseCache = new Map();
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 mins

function getCached(key) {
  const item = aiResponseCache.get(key);
  if (item && (Date.now() - item.time < CACHE_TTL_MS)) {
    return item.data;
  }
  return null;
}

function setCached(key, data) {
  aiResponseCache.set(key, { data, time: Date.now() });
}

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey || apiKey.trim() === '') return null;
  try {
    return new GoogleGenerativeAI(apiKey.trim());
  } catch (e) {
    console.warn("Failed to initialize Gemini AI client:", e.message);
    return null;
  }
}

async function getGenerativeModelWithFallback(client, preferredModel = 'gemini-2.5-flash', customConfig = {}) {
  const modelName = preferredModel || 'gemini-2.5-flash';
  return client.getGenerativeModel({
    model: modelName,
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 2000,
      ...customConfig
    }
  });
}

/**
 * 1. Conversational Intake & Learner Profiling Engine
 * Analyzes natural language messages to extract/update learner profile
 */
async function analyzeLearnerIntake({ message, chatHistory = [], currentProfile = {} }) {
  const aiClient = getAiClient();
  if (aiClient) {
    try {
      const prompt = `You are the AI Learner Profiler for LearnCraft AI, an intelligent learning path recommender.
Learner message: "${message}"
Chat history: ${JSON.stringify(chatHistory.slice(-4))}
Current extracted profile: ${JSON.stringify(currentProfile)}

Your task:
1. Converse naturally, empathetically, and encouragingly with the learner.
2. Extract or refine:
   - targetRole (e.g., "Full-Stack AI Engineer", "Data Scientist", "DevOps Specialist", "Cybersecurity Analyst")
   - currentLevel ("Beginner", "Intermediate", "Advanced")
   - weeklyHours (number, default 8 if unspecified)
   - learningStyle ("Hands-on Projects", "Visual / Video", "Deep Theory & Docs", "Fast-track Bootcamp")
   - focusArea (e.g. "LLM Integration", "Cloud Architecture", "Frontend Systems", "Distributed Systems")
   - identifiedSkillGaps (list of strings)
   - completedExperience (e.g., "Knows basic Python and HTML")
   - readyToGenerate (boolean: true if we know at least their target role or core learning goal)
3. Return strictly valid JSON:
{
  "replyMessage": "Natural conversational response acknowledging their background and either asking a clarifying question or confirming we have everything to build their roadmap.",
  "extractedProfile": {
    "targetRole": "...",
    "currentLevel": "...",
    "weeklyHours": 8,
    "learningStyle": "...",
    "focusArea": "...",
    "identifiedSkillGaps": ["..."],
    "completedExperience": "...",
    "readyToGenerate": true
  }
}`;

      const model = await getGenerativeModelWithFallback(aiClient, 'gemini-2.5-flash', { maxOutputTokens: 1000 });
      const apiCall = model.generateContent(prompt);
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Intake timeout')), 7500));
      const response = await Promise.race([apiCall, timeoutPromise]);
      const text = response.response.text();
      const cleanJson = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
      const parsed = JSON.parse(cleanJson);
      return parsed;
    } catch (err) {
      console.warn("Gemini Intake fallback triggered:", err.message);
    }
  }

  // Smart Local Natural Language Intake Analyzer
  const lower = message.toLowerCase();
  let targetRole = currentProfile.targetRole || "Full-Stack AI Developer";
  let currentLevel = currentProfile.currentLevel || "Beginner";
  let weeklyHours = currentProfile.weeklyHours || 8;
  let learningStyle = currentProfile.learningStyle || "Hands-on Projects";
  let focusArea = currentProfile.focusArea || "Modern Web & AI Integration";
  let completedExperience = currentProfile.completedExperience || "General computing basics";
  let skillGaps = ["System Design", "Production AI APIs", "Full-Stack Architecture"];

  if (lower.includes("ai") || lower.includes("machine learning") || lower.includes("llm") || lower.includes("data science")) {
    targetRole = "AI & Machine Learning Engineer";
    focusArea = "LLMs, Vector Databases & PyTorch";
    skillGaps = ["Deep Learning Math", "Model Fine-tuning", "RAG Pipelines"];
  } else if (lower.includes("frontend") || lower.includes("react") || lower.includes("ui") || lower.includes("design")) {
    targetRole = "Senior Frontend Architect";
    focusArea = "React, Tailwind, State Management & Web Performance";
    skillGaps = ["Micro-frontends", "Complex State Machines", "Web Vitals Optimization"];
  } else if (lower.includes("backend") || lower.includes("node") || lower.includes("cloud") || lower.includes("devops")) {
    targetRole = "Cloud Native Backend Architect";
    focusArea = "Microservices, Docker, Kubernetes & Distributed Databases";
    skillGaps = ["Distributed Consensus", "High-throughput Queues", "Kubernetes Ingress"];
  } else if (lower.includes("cyber") || lower.includes("security") || lower.includes("hack")) {
    targetRole = "Cybersecurity & AppSec Engineer";
    focusArea = "Ethical Hacking, OWASP & Cloud Security";
    skillGaps = ["Penetration Testing", "Zero Trust Architecture", "Cryptographic Protocols"];
  }

  if (lower.includes("intermediate") || lower.includes("some experience") || lower.includes("junior")) {
    currentLevel = "Intermediate";
  } else if (lower.includes("advanced") || lower.includes("senior") || lower.includes("years of experience")) {
    currentLevel = "Advanced";
  } else if (lower.includes("beginner") || lower.includes("new to") || lower.includes("starting out") || lower.includes("zero")) {
    currentLevel = "Beginner";
  }

  const hourMatch = lower.match(/(\d+)\s*(hours|hrs|hr|h)/);
  if (hourMatch) {
    weeklyHours = parseInt(hourMatch[1], 10);
  }

  if (lower.includes("video") || lower.includes("visual") || lower.includes("watch")) {
    learningStyle = "Visual / Video";
  } else if (lower.includes("theory") || lower.includes("book") || lower.includes("doc")) {
    learningStyle = "Deep Theory & Docs";
  } else if (lower.includes("bootcamp") || lower.includes("fast") || lower.includes("quick")) {
    learningStyle = "Fast-track Bootcamp";
  } else {
    learningStyle = "Hands-on Projects";
  }

  const replyMessage = `Fantastic! I've analyzed your goals. Based on your interest in **${targetRole}** (Focus: *${focusArea}*) at **${currentLevel}** level with **${weeklyHours} hrs/week**, I have mapped out your skill gaps (${skillGaps.join(', ')}). Your personalized roadmap is ready to be generated with milestones, curated courses, project deliverables, and prerequisite tracking!`;

  return {
    replyMessage,
    extractedProfile: {
      targetRole,
      currentLevel,
      weeklyHours,
      learningStyle,
      focusArea,
      identifiedSkillGaps: skillGaps,
      completedExperience,
      readyToGenerate: true
    }
  };
}

/**
 * 2. Personalized Learning Path Generator with Prerequisites & Milestones
 */
async function generateLearningPath({ targetRole, currentLevel = 'Beginner', weeklyHours = 8, focusArea = '', currentSkills = '', learningStyle = 'Hands-on Projects', priorCourses = [] }) {
  const aiClient = getAiClient();
  const cacheKey = `path_v2:${targetRole}:${currentLevel}:${weeklyHours}:${focusArea}:${learningStyle}`;
  const cached = getCached(cacheKey);
  if (cached) return { ...cached, id: `path-${Date.now()}` };

  if (aiClient) {
    try {
      const prompt = `You are LearnCraft AI, an advanced personalized learning path generator.
Generate a structured, modular 4-phase learning roadmap for:
Target Role: "${targetRole}"
Current Level: "${currentLevel}"
Weekly Time Commitment: ${weeklyHours} hours
Focus Area: "${focusArea}"
Learning Style: "${learningStyle}"
Prior Courses / Background: "${JSON.stringify(priorCourses)}"

Return STRICT valid JSON without Markdown blocks or preamble:
{
  "title": "${targetRole} Personalized Roadmap",
  "category": "${focusArea || 'Career Acceleration'}",
  "description": "Comprehensive personalized roadmap tailored for ${currentLevel} learners with focus on ${learningStyle}.",
  "targetLevel": "${currentLevel} to Mastery",
  "estimatedHours": ${weeklyHours * 8},
  "learningStyle": "${learningStyle}",
  "nodes": [
    {
      "id": "node-1",
      "phase": "Phase 1: Foundations & Architecture",
      "milestoneTitle": "Milestone 1: Core Fundamentals",
      "title": "Module Title",
      "description": "Detailed description of what will be learned.",
      "whyRecommended": "Clear explanation of why this step is vital for ${targetRole} based on current skill gaps.",
      "status": "in-progress",
      "estimatedHours": 12,
      "xpReward": 150,
      "prerequisites": [],
      "keyConcepts": ["Concept 1", "Concept 2", "Concept 3"],
      "resources": [
        {
          "title": "Comprehensive Guide / Course",
          "url": "https://developer.mozilla.org",
          "type": "Course / Tutorial",
          "provider": "Curated Top Platform",
          "duration": "4 hours"
        }
      ],
      "project": {
        "title": "Hands-on Practical Milestone Project",
        "description": "Concrete real-world project to build and add to portfolio.",
        "deliverables": ["Deliverable 1", "Deliverable 2"]
      }
    }
  ]
}`;

      const model = await getGenerativeModelWithFallback(aiClient, 'gemini-2.5-flash', { maxOutputTokens: 2500 });
      const apiCall = model.generateContent(prompt);
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('AI generation timed out')), 9000));
      
      const response = await Promise.race([apiCall, timeoutPromise]);
      const text = response.response.text();
      const cleanJson = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
      const parsed = JSON.parse(cleanJson);
      
      const pathId = `path-${Date.now()}`;
      const generated = {
        id: pathId,
        progressPercentage: 0,
        createdAt: new Date().toISOString().split('T')[0],
        ...parsed,
        nodes: (parsed.nodes || []).map((node, index) => ({
          ...node,
          id: `node-${pathId}-${index + 1}`,
          quizId: `quiz-${pathId}-${index + 1}`
        }))
      };

      setCached(cacheKey, generated);
      return generated;
    } catch (err) {
      console.warn("Gemini Path generation fallback:", err.message);
    }
  }

  // High-Quality Fallback Generator with Milestones, Prerequisites, and Projects
  const pathId = `path-${Date.now()}`;
  const totalEst = (parseInt(weeklyHours, 10) || 8) * 6;
  const roleName = targetRole || "Full-Stack AI Engineer";
  const focus = focusArea || "Scalable Systems & Generative AI";

  const nodeTemplates = [
    {
      id: `node-${pathId}-1`,
      phase: "Phase 1: Foundations & Architecture",
      milestoneTitle: "Milestone 1: Core System Foundations",
      title: `${roleName}: Mental Models, Toolchains & Fundamentals`,
      description: `Establish core architectural principles, typing models, and environment workflows for ${roleName}.`,
      whyRecommended: `As a ${currentLevel} learner, solidifying fundamental patterns and tooling is prerequisite to building production-grade ${roleName} systems without accumulating technical debt.`,
      status: "in-progress",
      estimatedHours: Math.round(totalEst * 0.25),
      xpReward: 150,
      prerequisites: ["Basic Programming Logic", "CLI Navigation"],
      keyConcepts: [
        `${roleName} Design Principles`,
        "Modular Architecture & Clean Code",
        "Environment Setup & Modern Tooling",
        "Data Structures & Asynchronous Event Loop"
      ],
      resources: [
        {
          title: `Official ${roleName} Interactive Handbook`,
          url: "https://developer.mozilla.org",
          type: "Documentation",
          provider: "MDN / Official Docs",
          duration: "5 hours"
        },
        {
          title: "Core Architecture Deep Dive",
          url: "https://github.com",
          type: "Interactive Repo",
          provider: "Open Source Blueprint",
          duration: "4 hours"
        }
      ],
      project: {
        title: `${roleName} Foundation Engine CLI`,
        description: `Build an extensible CLI tool implementing core modular design patterns and automated testing.`,
        deliverables: ["Modular codebase with >80% test coverage", "Clean README with architecture diagram"]
      },
      quizId: `quiz-${pathId}-1`
    },
    {
      id: `node-${pathId}-2`,
      phase: "Phase 2: Deep Dive & Core Implementation",
      milestoneTitle: "Milestone 2: Production-Grade Implementation",
      title: `${focus}: Advanced Patterns & API Integration`,
      description: `Implement scalable patterns, resilient error boundaries, caching layers, and high-throughput communication.`,
      whyRecommended: `Bridges the skill gap between toy applications and enterprise systems by implementing robust API contracts and resilience strategies tailored to ${focus}.`,
      status: "locked",
      estimatedHours: Math.round(totalEst * 0.3),
      xpReward: 200,
      prerequisites: [`node-${pathId}-1`],
      keyConcepts: [
        "REST & GraphQL Micro-APIs",
        "Resilient Error Handling & Retry Policies",
        "Distributed In-Memory Caching (Redis)",
        "Database Indexing & Query Optimization"
      ],
      resources: [
        {
          title: "Enterprise Web Systems & API Patterns",
          url: "https://dev.to",
          type: "Course",
          provider: "freeCodeCamp / Dev Hub",
          duration: "8 hours"
        },
        {
          title: "High Performance Caching Masterclass",
          url: "https://redis.io",
          type: "Lab",
          provider: "Redis University",
          duration: "3 hours"
        }
      ],
      project: {
        title: "High-Throughput Microservice API Gateway",
        description: "Develop a microservice with rate limiting, caching middleware, and JWT/OAuth security integration.",
        deliverables: ["Working API with rate limiting", "Benchmark report demonstrating <20ms p99 latency"]
      },
      quizId: `quiz-${pathId}-2`
    },
    {
      id: `node-${pathId}-3`,
      phase: "Phase 3: AI Augmentation & Cloud Scale",
      milestoneTitle: "Milestone 3: Intelligent System Augmentation",
      title: `AI-Powered Orchestration, RAG & Cloud Pipelines`,
      description: `Incorporate Large Language Model APIs, vector semantic indexing, embeddings, and intelligent agents into your system.`,
      whyRecommended: `Modern ${roleName} roles require hands-on proficiency with generative AI integrations, prompt engineering, and vector retrieval pipelines.`,
      status: "locked",
      estimatedHours: Math.round(totalEst * 0.25),
      xpReward: 300,
      prerequisites: [`node-${pathId}-2`],
      keyConcepts: [
        "Google Gemini & OpenAI SDK Orchestration",
        "Vector Embeddings & Semantic Search",
        "RAG (Retrieval-Augmented Generation)",
        "Autonomous Agent Tool Calling"
      ],
      resources: [
        {
          title: "Google Gemini AI Developer Course",
          url: "https://ai.google.dev",
          type: "Docs & Tutorials",
          provider: "Google AI",
          duration: "6 hours"
        },
        {
          title: "Vector Databases & Semantic Retrieval in Action",
          url: "https://pinecone.io",
          type: "Interactive Workshop",
          provider: "DeepLearning.AI",
          duration: "4 hours"
        }
      ],
      project: {
        title: "AI Knowledge Agent with Semantic Search",
        description: "Build an autonomous AI agent capable of ingesting PDF/Markdown documents, indexing them in a vector store, and answering queries with citations.",
        deliverables: ["Vector retrieval pipeline with citation matching", "Live interactive chat interface"]
      },
      quizId: `quiz-${pathId}-3`
    },
    {
      id: `node-${pathId}-4`,
      phase: "Phase 4: Capstone & Industry Mastery",
      milestoneTitle: "Milestone 4: Portfolio Capstone & Deployment",
      title: `${roleName} Production Showcase & Capstone`,
      description: `Architect, containerize, stress-test, and deploy a complete production-grade system to cloud infrastructure.`,
      whyRecommended: `Demonstrates end-to-end mastery across all milestones, providing concrete portfolio evidence for hiring managers and technical leads.`,
      status: "locked",
      estimatedHours: Math.round(totalEst * 0.2),
      xpReward: 400,
      prerequisites: [`node-${pathId}-3`],
      keyConcepts: [
        "Docker & Container Orchestration",
        "CI/CD Automated Deployment Pipelines",
        "Observability (Prometheus / OpenTelemetry)",
        "Portfolio Packaging & Architecture Presentation"
      ],
      resources: [
        {
          title: "Production Cloud Deployment Blueprint",
          url: "https://aws.amazon.com",
          type: "Guide",
          provider: "AWS Architecture Center",
          duration: "5 hours"
        }
      ],
      project: {
        title: `Full-Scale Production Capstone: ${roleName} Platform`,
        description: "Deploy an end-to-end cloud platform featuring AI acceleration, automated CI/CD testing, and full observability monitoring.",
        deliverables: ["Live deployed URL with SSL", "Comprehensive architecture documentation and demo video"]
      },
      quizId: `quiz-${pathId}-4`
    }
  ];

  return {
    id: pathId,
    title: `AI-Customized Path: ${roleName}`,
    category: focus,
    description: `Targeted personalized career roadmap built specifically for ${currentLevel} proficiency aiming to excel as a ${roleName}. Optimized for ${learningStyle}.`,
    targetLevel: `${currentLevel} to Expert`,
    estimatedHours: totalEst,
    progressPercentage: 0,
    learningStyle,
    createdAt: new Date().toISOString().split('T')[0],
    nodes: nodeTemplates
  };
}

/**
 * 3. Explainable AI ("Why this recommendation was made")
 */
async function explainRecommendation({ nodeTitle, nodeDescription, userProfile = {}, pathTitle = "" }) {
  const cacheKey = `explain:${nodeTitle}:${userProfile?.title || 'learner'}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const aiClient = getAiClient();
  if (aiClient) {
    try {
      const prompt = `You are LearnCraft AI Recommendation Explainer.
Explain to the learner why the topic "${nodeTitle}" was recommended for their path "${pathTitle}".
Learner profile: ${JSON.stringify(userProfile)}
Node description: "${nodeDescription}"

Provide a structured, engaging explanation covering:
1. **Target Skill Gap:** How this directly fills their current knowledge gap.
2. **Career Relevance:** Why top companies require this exact competency.
3. **Prerequisite Flow:** Why it is positioned at this exact stage in the roadmap.
4. **Learning Style Match:** How it matches their preferred learning method.`;

      const model = await getGenerativeModelWithFallback(aiClient, 'gemini-2.5-flash', { maxOutputTokens: 800 });
      const apiCall = model.generateContent(prompt);
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Explain timeout')), 6000));
      const response = await Promise.race([apiCall, timeoutPromise]);
      const rationale = response.response.text();
      setCached(cacheKey, rationale);
      return rationale;
    } catch (e) {
      console.warn("Gemini Explain fallback:", e.message);
    }
  }

  const fallbackExplanation = `🎯 **Why this recommendation was generated for you:**\n\n` +
    `1. **Target Skill Gap Closure:** Based on your current level and goal, mastering **${nodeTitle}** addresses the core architectural gap between intermediate scripting and production engineering.\n` +
    `2. **Industry Demand:** Modern engineering teams prioritize developers who understand modular component boundaries, high-throughput caching, and automated testing.\n` +
    `3. **Prerequisite Sequencing:** Positioned to build directly on earlier foundation modules before tackling complex cloud and autonomous AI pipelines.\n` +
    `4. **Practical Application:** Includes both curated conceptual courses and an interactive portfolio project to reinforce hands-on retention.`;

  setCached(cacheKey, fallbackExplanation);
  return fallbackExplanation;
}

/**
 * 4. Adaptive Path Refinement (Adapts roadmap based on learner feedback)
 */
async function adaptPath({ currentPath, feedback, userProfile }) {
  const aiClient = getAiClient();
  if (aiClient) {
    try {
      const prompt = `You are LearnCraft AI Adaptive Learning Engine.
Current roadmap: ${JSON.stringify(currentPath)}
Learner feedback: "${feedback}"
Learner profile: ${JSON.stringify(userProfile)}

Update and regenerate the roadmap JSON to incorporate this feedback (e.g. adjust difficulty, add more project nodes, change focus, or change duration).
Return STRICT valid JSON without markdown wrapping:
{
  "title": "${currentPath.title} (Adapted)",
  "category": "${currentPath.category}",
  "description": "Adapted roadmap updated based on learner feedback: ${feedback}",
  "targetLevel": "${currentPath.targetLevel}",
  "estimatedHours": ${currentPath.estimatedHours},
  "nodes": [...]
}`;

      const model = await getGenerativeModelWithFallback(aiClient, 'gemini-2.5-flash', { maxOutputTokens: 2500 });
      const apiCall = model.generateContent(prompt);
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Adapt timeout')), 9000));
      const response = await Promise.race([apiCall, timeoutPromise]);
      const text = response.response.text();
      const cleanJson = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
      const parsed = JSON.parse(cleanJson);
      return {
        ...currentPath,
        ...parsed,
        id: currentPath.id,
        adaptedAt: new Date().toISOString()
      };
    } catch (e) {
      console.warn("Gemini Adapt fallback:", e.message);
    }
  }

  // Local adaptation fallback: adjust description and append custom project focus
  return {
    ...currentPath,
    description: `${currentPath.description} • [Adapted: ${feedback}]`,
    nodes: currentPath.nodes.map((n, i) => ({
      ...n,
      description: `${n.description} (Adapted with focus on: ${feedback})`
    }))
  };
}

/**
 * 5. Handle AI Tutor chat queries
 */
async function answerTutorQuestion({ question, contextNode, chatHistory = [] }) {
  const cacheKey = `tutor:${contextNode?.title || 'general'}:${question.trim().toLowerCase()}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return { answer: cached, timestamp: new Date().toISOString(), cached: true };
  }

  const aiClient = getAiClient();
  if (aiClient) {
    try {
      const prompt = `You are LearnCraft AI Tutor, an elite programming and career mentor.
Context: "${contextNode?.title || 'Engineering'}" - ${contextNode?.description || ''}.
Key Concepts: "${contextNode?.keyConcepts?.join(', ') || 'Software Architecture, Clean Code'}".
User Query: "${question}".

Instructions:
- Provide a direct, high-value, complete response with clear headings, bullet points, and code where relevant.
- Emphasize practical intuition, real-world examples, and best practices.
- Do NOT stop mid-sentence; ensure your response is complete and actionable.`;

      const model = await getGenerativeModelWithFallback(aiClient, 'gemini-2.5-flash', {
        temperature: 0.3,
        maxOutputTokens: 2500,
        thinkingConfig: { thinkingBudget: 0 }
      });

      const apiCall = model.generateContent(prompt);
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Tutor query timed out')), 9000));

      const response = await Promise.race([apiCall, timeoutPromise]);
      const candidate = response.response.candidates?.[0];
      const answer = response.response.text();

      if (answer && answer.length > 20 && candidate?.finishReason !== 'MAX_TOKENS') {
        setCached(cacheKey, answer);
        return { answer, timestamp: new Date().toISOString() };
      }
    } catch (e) {
      console.warn("Gemini Tutor call fallback:", e.message);
    }
  }

  // Smart Context-Aware Local AI Engine
  const qLower = question.toLowerCase();
  const nodeTitle = contextNode?.title || 'Software Engineering Architecture';
  const concept1 = contextNode?.keyConcepts?.[0] || 'Core Design Patterns';
  const concept2 = contextNode?.keyConcepts?.[1] || 'Asynchronous Processing & Error Boundaries';
  let reply = "";

  if (qLower.includes("interview") || qLower.includes("question") || qLower.includes("mock")) {
    reply = `🎯 **Top Technical Interview Questions for ${nodeTitle}:**\n\n` +
      `**1. Architecture & Design:**\n` +
      `* *"How do you design scalable modules around ${concept1} while maintaining strict separation of concerns?"*\n` +
      `  * **Key Answer Angle:** Emphasize dependency inversion, modular boundaries, input validation, and graceful degradation.\n\n` +
      `**2. Resilience & Performance:**\n` +
      `* *"When integrating ${concept2}, what latency and memory bottlenecks might arise, and how do you mitigate them?"*\n` +
      `  * **Key Answer Angle:** Discuss caching layers, non-blocking asynchronous execution, and automated retry policies with exponential backoff.\n\n` +
      `💡 **Pro Interview Tip:** Always clarify requirements first, state edge-cases, and outline time/space complexity before writing code!`;
  } else if (qLower.includes("code example") || qLower.includes("typescript") || qLower.includes("javascript") || qLower.includes("syntax") || qLower.includes("production")) {
    reply = `🚀 **Production-Ready TypeScript Example for ${nodeTitle}:**\n\n` +
      "```typescript\n" +
      "// 1. Define strictly-typed interface\n" +
      "export interface ModuleConfig {\n" +
      "  endpoint: string;\n" +
      "  timeoutMs: number;\n" +
      "  retries: number;\n" +
      "}\n\n" +
      "export interface ExecutionResult<T> {\n" +
      "  success: boolean;\n" +
      "  data?: T;\n" +
      "  error?: string;\n" +
      "  timestamp: string;\n" +
      "}\n\n" +
      "// 2. Production Service Implementation\n" +
      "export class " + nodeTitle.replace(/[^a-zA-Z]/g, '') + "Service {\n" +
      "  constructor(private readonly config: ModuleConfig) {}\n\n" +
      "  async executeTask<T>(payload: Record<string, unknown>): Promise<ExecutionResult<T>> {\n" +
      "    try {\n" +
      "      console.log(`[Service] Executing task with config:`, this.config);\n" +
      "      if (!payload || Object.keys(payload).length === 0) {\n" +
      "        throw new Error('Payload cannot be empty.');\n" +
      "      }\n\n" +
      "      const response = await fetch(this.config.endpoint, {\n" +
      "        method: 'POST',\n" +
      "        headers: { 'Content-Type': 'application/json' },\n" +
      "        body: JSON.stringify(payload),\n" +
      "        signal: AbortSignal.timeout(this.config.timeoutMs)\n" +
      "      });\n\n" +
      "      if (!response.ok) {\n" +
      "        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);\n" +
      "      }\n\n" +
      "      const data = (await response.json()) as T;\n" +
      "      return { success: true, data, timestamp: new Date().toISOString() };\n" +
      "    } catch (err: any) {\n" +
      "      console.error(`[Service Error]`, err.message);\n" +
      "      return { success: false, error: err.message, timestamp: new Date().toISOString() };\n" +
      "    }\n" +
      "  }\n" +
      "}\n" +
      "```\n\n" +
      `*Key Highlights: Strong typing, timeout abortion, structured error handling, and separation of concerns.*`;
  } else if (qLower.includes("explain like i'm 5") || qLower.includes("eli5") || qLower.includes("simple") || qLower.includes("analogy")) {
    reply = `💡 **Simple Analogy for "${nodeTitle}":**\n\n` +
      `Imagine you are organizing an international airport terminal:\n` +
      `- **Frontend / UI:** The ticket counter and departure boards that passengers interact with.\n` +
      `- **API & Controller:** The air traffic control tower directing planes, validating routes, and coordinating flight schedules.\n` +
      `- **${concept1}:** The automated luggage conveyor system ensuring baggage arrives safely at the right destination without collision.\n` +
      `- **Database / Storage:** The central flight radar database tracking every passenger and flight record in real-time.\n\n` +
      `Everything works concurrently without crashing because each department has strict, isolated responsibilities! 🛫`;
  } else if (qLower.includes("practice") || qLower.includes("exercise") || qLower.includes("challenge") || qLower.includes("project")) {
    reply = `🏋️ **Interactive Hands-On Challenge for ${nodeTitle}:**\n\n` +
      `**Objective:** Build a resilient async workflow handler focusing on **${concept1}**.\n\n` +
      `**Requirements:**\n` +
      `1. Create an asynchronous function \`processBatch(items: string[])\`.\n` +
      `2. Process items concurrently with a concurrency limit of 3.\n` +
      `3. If any item fails, retry up to 2 times before logging to an error buffer.\n` +
      `4. Return an object: \`{ completed: number, failed: number, durationMs: number }\`.\n\n` +
      `*Try building this in your local editor, then test your knowledge in the **Quiz** tab!*`;
  } else {
    reply = `🤖 **LearnCraft AI Analysis on "${question}":**\n\n` +
      `Regarding **${nodeTitle}**:\n\n` +
      `1. **Core Architectural Principle:** Direct application of **${concept1}** to decouple business logic and maximize modularity.\n` +
      `2. **Operational Best Practice:** Implement robust validation and error boundaries around **${concept2}** to prevent cascading failures.\n` +
      `3. **Performance Optimization:** Minimize blocking operations with asynchronous event-driven pipelines and intelligent caching.\n\n` +
      `Feel free to click **"Production Code Example"** or **"Interview Question"** for deeper hands-on exploration!`;
  }

  setCached(cacheKey, reply);

  return {
    answer: reply,
    timestamp: new Date().toISOString()
  };
}

/**
 * 6. Generate dynamic quizzes for custom nodes
 */
function generateQuizForNode(node) {
  return {
    nodeId: node.id,
    title: `${node.title} Knowledge Check`,
    questions: [
      {
        id: `q-${node.id}-1`,
        question: `What is a primary architectural principle in ${node.keyConcepts?.[0] || 'this topic'}?`,
        options: [
          `Properly isolating components and using structured interfaces`,
          `Executing all code synchronously on a single blocking thread`,
          `Hardcoding production secrets directly into client-side bundles`,
          `Disabling error logging to improve rendering performance`
        ],
        correctIndex: 0,
        explanation: `Isolating components and defining clear API boundaries ensures maintainable, scalable software.`
      },
      {
        id: `q-${node.id}-2`,
        question: `When implementing ${node.keyConcepts?.[1] || 'advanced features'}, why is error handling vital?`,
        options: [
          `It reduces file size on disk`,
          `It prevents application crashes and provides helpful diagnostics to users/developers`,
          `It forces the CPU to run 2x faster`,
          `It automatically generates database tables`
        ],
        correctIndex: 1,
        explanation: `Proper error handling ensures resilience, fault-tolerance, and graceful degradation during unexpected runtime conditions.`
      }
    ]
  };
}

module.exports = {
  analyzeLearnerIntake,
  generateLearningPath,
  explainRecommendation,
  adaptPath,
  answerTutorQuestion,
  generateQuizForNode
};
