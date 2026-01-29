import axios from 'axios';

// Connects to your running FastAPI backend
const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// Automatically add the JWT token to every request if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;