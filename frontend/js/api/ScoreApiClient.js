const API_BASE = 'http://localhost:3001';

async function safeFetch(url, options) {
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data.error || 'Request failed' };
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: 'Network error' };
  }
}

export async function submitScore(username, score) {
  return safeFetch(`${API_BASE}/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, score }),
  });
}

export async function fetchScoreboard() {
  return safeFetch(`${API_BASE}/scores`);
}
