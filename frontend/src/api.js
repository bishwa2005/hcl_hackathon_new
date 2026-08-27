const API_BASE = '/api';

// Helper to get active user ID from localStorage
function getStoredUserId() {
  try {
    const raw = localStorage.getItem('learncraft_user');
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed?.id || null;
    }
  } catch (e) {}
  return null;
}

function getAuthHeaders(customHeaders = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...customHeaders
  };
  const userId = getStoredUserId();
  if (userId) {
    headers['x-user-id'] = userId;
  }
  return headers;
}

// Authentication APIs
export async function registerUser(userData) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return res.json();
}

export async function loginUser(credentials) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  return res.json();
}

export async function demoLogin() {
  const res = await fetch(`${API_BASE}/auth/demo-login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  return res.json();
}

export async function fetchAvailableUsers() {
  const res = await fetch(`${API_BASE}/auth/users`);
  return res.json();
}

export async function fetchCurrentUser(userId) {
  const headers = getAuthHeaders();
  if (userId) headers['x-user-id'] = userId;
  const res = await fetch(`${API_BASE}/auth/me`, { headers });
  return res.json();
}

// Learning Path APIs
export async function fetchPaths(userId) {
  const headers = getAuthHeaders();
  if (userId) headers['x-user-id'] = userId;
  const res = await fetch(`${API_BASE}/paths`, { headers });
  return res.json();
}

export async function fetchPathById(id) {
  const res = await fetch(`${API_BASE}/paths/${id}`, { headers: getAuthHeaders() });
  return res.json();
}

export async function generateAIPath(payload) {
  const res = await fetch(`${API_BASE}/paths/generate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function adaptPath({ pathId, feedback }) {
  const res = await fetch(`${API_BASE}/paths/adapt`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ pathId, feedback })
  });
  return res.json();
}

export async function fetchNodeRationale(pathId, nodeId) {
  const res = await fetch(`${API_BASE}/paths/${pathId}/nodes/${nodeId}/why`, { headers: getAuthHeaders() });
  return res.json();
}

export async function updateNodeStatus(pathId, nodeId, status) {
  const res = await fetch(`${API_BASE}/paths/${pathId}/nodes/${nodeId}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ status })
  });
  return res.json();
}

export async function sendIntakeMessage({ message, chatHistory, currentProfile }) {
  const res = await fetch(`${API_BASE}/intake/chat`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ message, chatHistory, currentProfile })
  });
  return res.json();
}

export async function saveIntakeProfile(profile) {
  const res = await fetch(`${API_BASE}/intake/profile`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ profile })
  });
  return res.json();
}

export async function askAITutor({ question, contextNode, chatHistory }) {
  const res = await fetch(`${API_BASE}/tutor/chat`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ question, contextNode, chatHistory })
  });
  return res.json();
}

export async function fetchQuiz(nodeId) {
  const res = await fetch(`${API_BASE}/quizzes/${nodeId}`, { headers: getAuthHeaders() });
  return res.json();
}

export async function submitQuiz({ nodeId, pathId, answers }) {
  const res = await fetch(`${API_BASE}/quizzes/evaluate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ nodeId, pathId, answers })
  });
  return res.json();
}

export async function fetchUserProfile(userId) {
  const headers = getAuthHeaders();
  if (userId) headers['x-user-id'] = userId;
  const res = await fetch(`${API_BASE}/user/profile`, { headers });
  return res.json();
}

export async function updateUserProfile(payload) {
  const res = await fetch(`${API_BASE}/user/profile`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function generateCertificate(payload) {
  const res = await fetch(`${API_BASE}/user/certificate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}
