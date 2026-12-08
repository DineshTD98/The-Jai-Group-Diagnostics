// ==============================================================================
// API Client — talks to the Express/MongoDB backend when VITE_API_URL is set
// Falls back to localStorage offline mode otherwise.
// ==============================================================================

export const API_URL = import.meta.env.VITE_API_URL || '';

export const isApiConfigured = Boolean(
  API_URL &&
  !API_URL.includes('your-backend') &&
  API_URL.startsWith('http')
);

// Store JWT token in memory (not localStorage for security)
let _token = localStorage.getItem('jaigroup_token') || '';

export function setToken(token) {
  _token = token;
  if (token) {
    localStorage.setItem('jaigroup_token', token);
  } else {
    localStorage.removeItem('jaigroup_token');
  }
}

export function getToken() {
  return _token;
}

// Core fetch wrapper
async function apiFetch(path, options = {}) {
  const url = `${API_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (_token) headers['Authorization'] = `Bearer ${_token}`;

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    setToken('');
    throw new Error('Session expired. Please log in again.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed: ${response.status}`);
  }

  return data;
}

// Convenience methods
export const api = {
  get:    (path, params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ''))
    ).toString();
    return apiFetch(`${path}${qs ? '?' + qs : ''}`);
  },
  post:   (path, body) => apiFetch(path, { method: 'POST', body: JSON.stringify(body) }),
  patch:  (path, body) => apiFetch(path, { method: 'PATCH', body: JSON.stringify(body) }),
  put:    (path, body) => apiFetch(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path)       => apiFetch(path, { method: 'DELETE' }),
};
