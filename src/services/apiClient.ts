import axios from 'axios';

const baseURL = typeof window === 'undefined'
  ? (process.env.BACKEND_API_URL ? `${process.env.BACKEND_API_URL}/api` : 'http://127.0.0.1:8000/api')
  : (process.env.NEXT_PUBLIC_API_URL || '/api');

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('plater_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;