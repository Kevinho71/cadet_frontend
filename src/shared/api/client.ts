// ============================================================================
// CLIENTE AXIOS CONFIGURADO
// ============================================================================

import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import env from '@/config/env';

// Crear instancia de Axios
const apiClient: AxiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: env.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de Request - Agregar token si existe
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth_token');
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Interceptor de Response - Manejo de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Si el token expiró o es inválido (401)
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }

    // Si no tiene permisos (403)
    if (error.response?.status === 403) {
      console.error('No tienes permisos para realizar esta acción');
    }

    // Si hay error de servidor (500)
    if (error.response?.status === 500) {
      console.error('Error interno del servidor');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
