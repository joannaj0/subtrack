const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';
const API_URL = `${BASE_URL}/api/subscriptions`;

async function parseResponse(response) {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `HTTP ${response.status}`);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export const subscriptionsApi = {
  getAll() {
    return fetch(API_URL).then(parseResponse);
  },
  create(payload) {
    return fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).then(parseResponse);
  },
  update(id, payload) {
    return fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).then(parseResponse);
  },
  remove(id) {
    return fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    }).then(parseResponse);
  },
};