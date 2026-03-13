const API_BASE = '/api';
const BACKEND_DIRECT = 'http://localhost:8000/api';

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API Error ${res.status}: ${body}`);
  }
  return res.json();
}

export async function analyzeIdea(idea, problemStatement) {
  // Call backend directly to avoid Next.js proxy timeout on long-running analysis
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5 * 60 * 1000); // 5 min timeout
  try {
    const res = await fetch(`${BACKEND_DIRECT}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea, problem_statement: problemStatement }),
      signal: controller.signal,
    });
    return handleResponse(res);
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getIdeas() {
  const res = await fetch(`${API_BASE}/ideas`);
  return handleResponse(res);
}

export async function getIdeaReport(ideaId) {
  const res = await fetch(`${API_BASE}/ideas/${ideaId}`);
  return handleResponse(res);
}

export async function sendChatMessage(ideaId, message) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idea_id: ideaId, message }),
  });
  return handleResponse(res);
}

export async function getChatHistory(ideaId) {
  const res = await fetch(`${API_BASE}/chat/${ideaId}`);
  return handleResponse(res);
}

export async function deleteIdea(ideaId) {
  const res = await fetch(`${API_BASE}/ideas/${ideaId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Delete failed');
}
