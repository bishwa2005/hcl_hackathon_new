const API_BASE = '/api';

export async function fetchPaths() {
  const res = await fetch(`${API_BASE}/paths`);
  return res.json();
}

export async function fetchPathById(id) {
  const res = await fetch(`${API_BASE}/paths/${id}`);
  return res.json();
}

export async function generateAIPath(payload) {
  const res = await fetch(`${API_BASE}/paths/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function adaptPath({ pathId, feedback }) {
  const res = await fetch(`${API_BASE}/paths/adapt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pathId, feedback })
  });
  return res.json();
}

export async function fetchNodeRationale(pathId, nodeId) {
  const res = await fetch(`${API_BASE}/paths/${pathId}/nodes/${nodeId}/why`);
  return res.json();
}

export async function updateNodeStatus(pathId, nodeId, status) {
  const res = await fetch(`${API_BASE}/paths/${pathId}/nodes/${nodeId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  return res.json();
}

export async function sendIntakeMessage({ message, chatHistory, currentProfile }) {
  const res = await fetch(`${API_BASE}/intake/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, chatHistory, currentProfile })
  });
  return res.json();
}

export async function saveIntakeProfile(profile) {
  const res = await fetch(`${API_BASE}/intake/profile`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile })
  });
  return res.json();
}

export async function askAITutor({ question, contextNode, chatHistory }) {
  const res = await fetch(`${API_BASE}/tutor/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, contextNode, chatHistory })
  });
  return res.json();
}

export async function fetchQuiz(nodeId) {
  const res = await fetch(`${API_BASE}/quizzes/${nodeId}`);
  return res.json();
}

export async function submitQuiz({ nodeId, pathId, answers }) {
  const res = await fetch(`${API_BASE}/quizzes/evaluate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodeId, pathId, answers })
  });
  return res.json();
}

export async function fetchUserProfile() {
  const res = await fetch(`${API_BASE}/user/profile`);
  return res.json();
}

export async function updateUserProfile(payload) {
  const res = await fetch(`${API_BASE}/user/profile`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function generateCertificate(payload) {
  const res = await fetch(`${API_BASE}/user/certificate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}
