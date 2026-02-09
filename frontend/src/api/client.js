const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

function getHeaders(includeAuth = true) {
  const headers = {
    'Content-Type': 'application/json',
  };
  const token = getToken();
  if (includeAuth && token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

function getFormHeaders(includeAuth = true) {
  const headers = {};
  const token = getToken();
  if (includeAuth && token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: getHeaders(false),
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Login failed');
  }
  return res.json();
}

export async function getReports() {
  const res = await fetch(`${API_BASE}/reports`, {
    headers: getHeaders(),
  });
  if (!res.ok) {
    if (res.status === 401) throw new Error('Unauthorized');
    throw new Error('Failed to fetch reports');
  }
  return res.json();
}

export async function getReport(id) {
  const res = await fetch(`${API_BASE}/reports/${id}`, {
    headers: getHeaders(),
  });
  if (!res.ok) {
    if (res.status === 401) throw new Error('Unauthorized');
    if (res.status === 404) throw new Error('Report not found');
    throw new Error('Failed to fetch report');
  }
  return res.json();
}

export async function createReport(formData) {
  const res = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: getFormHeaders(),
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || err.validationErrors?.[0] || 'Failed to create report');
  }
  return res.json();
}

export async function updateReportStatus(id, status) {
  const res = await fetch(`${API_BASE}/reports/${id}/status`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    if (res.status === 404) throw new Error('Report not found');
    throw new Error('Failed to update status');
  }
  return res.json();
}
