import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://urban-growth-dashboard-1.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request Interceptor for JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('urbancore_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const loginUser = async (username, password) => {
  try {
    const response = await api.post('/login', { username, password });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Login failed';
  }
};

export const predictGrowth = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  try {
    const response = await api.post('/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Something went wrong with the prediction';
  }
};

export default api;
