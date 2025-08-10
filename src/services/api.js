import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Update with your Laravel API URL
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add request interceptor for auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default {
  // Auth endpoints
  login: (credentials) => api.post('/login', credentials),
  register: (data) => api.post('/register', data),
  logout: () => api.post('/logout'),

  // Client endpoints
  getServices: (filters) => api.get('/services', { params: filters }),

  // Provider endpoints
  updateProfile: (data) => api.put('/provider/profile', data),
  updateServices: (data) => api.put('/provider/services', data),

  // Admin endpoints
  getClients: () => api.get('/admin/clients'),
  getProviders: () => api.get('/admin/providers'),
  // Add more API calls as needed
};
