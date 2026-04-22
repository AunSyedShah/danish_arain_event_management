import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (email, password) => api.post('/auth/login', { email, password }),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, newPassword) => api.post('/auth/reset-password', { token, newPassword }),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
};

export const expoAPI = {
  createExpo: (data) => api.post('/expos', data),
  getExpos: (params) => api.get('/expos', { params }),
  getExpoById: (id) => api.get(`/expos/${id}`),
  updateExpo: (id, data) => api.put(`/expos/${id}`, data),
  deleteExpo: (id) => api.delete(`/expos/${id}`),
  publishExpo: (id, newStatus) => api.patch(`/expos/${id}/publish`, { newStatus }),
  togglePublishing: (id) => api.patch(`/expos/${id}/toggle-publish`),
  getFloorPlan: (id) => api.get(`/expos/${id}/floor-plan`),
};

export const boothAPI = {
  createBooth: (expoId, data) => api.post(`/expos/${expoId}/booths`, data),
  getBooths: (expoId, params) => api.get(`/expos/${expoId}/booths`, { params }),
  getBoothById: (id) => api.get(`/booths/${id}`),
  updateBooth: (id, data) => api.put(`/booths/${id}`, data),
  deleteBooth: (id) => api.delete(`/booths/${id}`),
  createBoothCategory: (data) => api.post('/booth-categories', data),
  getBoothCategories: () => api.get('/booth-categories'),
};

export const allocationAPI = {
  allocateBooth: (data) => api.post('/booth-allocations', data),
  getAllocations: (params) => api.get('/booth-allocations', { params }),
  getAllocationById: (id) => api.get(`/booth-allocations/${id}`),
  updateAllocationStatus: (id, status) => api.patch(`/booth-allocations/${id}/status`, { status }),
  deallocateBooth: (id) => api.delete(`/booth-allocations/${id}`),
};

export default api;
