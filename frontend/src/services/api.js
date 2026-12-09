const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

function getAuthToken() {
  return localStorage.getItem('grasp_auth_token');
}

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const token = getAuthToken();
  
  const headers = { 
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...(options.headers || {})
  };
  
  const response = await fetch(url, { ...options, headers });
  
  if (!response.ok) {
    if (response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('grasp_auth_token');
      localStorage.removeItem('grasp_auth_user');
      window.location.href = '/login';
      return;
    }
    
    const text = await response.text();
    let errorMessage = text || `Request failed with ${response.status}`;
    
    try {
      const errorData = JSON.parse(text);
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      // Use text as is
    }
    
    throw new Error(errorMessage);
  }
  
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' })
};



