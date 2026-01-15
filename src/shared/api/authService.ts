// ============================================================================
// SERVICIO DE AUTENTICACIÓN
// ============================================================================

import apiClient from './client';
import { LoginRequest, LoginResponse, UsuarioResponseDTO } from '@/shared/types/api.types';

export const authService = {
  /**
   * Login con email y contraseña
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/auth/login', credentials);
    
    // Guardar token en localStorage
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('auth_user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  },

  /**
   * Logout
   */
  logout: (): void => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  },

  /**
   * Verificar si el usuario está autenticado
   */
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('auth_token');
  },

  /**
   * Obtener usuario actual
   */
  getCurrentUser: (): UsuarioResponseDTO | null => {
    const userStr = localStorage.getItem('auth_user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Validar token
   */
  validateToken: async (): Promise<boolean> => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) return false;

      await apiClient.post('/api/auth/validate', null, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Obtener información del usuario actual desde el backend
   */
  me: async (): Promise<UsuarioResponseDTO> => {
    const token = localStorage.getItem('auth_token');
    const response = await apiClient.get<UsuarioResponseDTO>('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default authService;
