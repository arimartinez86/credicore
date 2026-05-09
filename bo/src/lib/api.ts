import axios, { AxiosInstance } from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api: AxiosInstance = axios.create({
  baseURL,
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bo_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/bo/login')) {
      const refreshToken = localStorage.getItem('bo_refresh_token');
      if (refreshToken) {
        try {
          const res = await axios.post(`${baseURL}/auth/bo/refresh`, { refreshToken });
          localStorage.setItem('bo_token', res.data.accessToken);
          localStorage.setItem('bo_refresh_token', res.data.refreshToken);
          originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;
          return api(originalRequest);
        } catch {
          window.location.href = '/login?sesion=expirada';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
