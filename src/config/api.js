// API Configuration
const isDevelopment = import.meta.env.DEV;

export const API_CONFIG = {
  BASE_URL: isDevelopment 
    ? 'http://localhost:3001' 
    : import.meta.env.VITE_API_URL || 'https://your-backend-url.render.com',
  SOCKET_URL: isDevelopment 
    ? 'http://localhost:3001' 
    : import.meta.env.VITE_SOCKET_URL || 'https://your-backend-url.render.com',
};

export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  
  return response.json();
};