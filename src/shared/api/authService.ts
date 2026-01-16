// ============================================================================
// SERVICIO DE AUTENTICACIÓN
// ============================================================================

import apiClient from './client';
import type { LoginRequest, LoginResponse, UsuarioResponseDTO, OAuth2User } from '@/shared/types/api.types';
import env from '@/config/env';

export const authService = {
  /**
   * Decodificar JWT para extraer información
   */
  decodeJWT: (token: string): { roles?: string; email?: string; personaId?: number; socioId?: number; sub?: string } | null => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error al decodificar JWT:', error);
      return null;
    }
  },

  /**
   * Login con email y contraseña
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/auth/login', credentials);
    
    // Guardar token en localStorage
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('userEmail', response.data.email);
      localStorage.setItem('personaId', response.data.personaId.toString());
      localStorage.setItem('username', response.data.username);
      
      // Decodificar JWT para extraer roles y socioId
      const decodedToken = authService.decodeJWT(response.data.token);
      console.log('Token decodificado:', decodedToken);
      
      if (decodedToken) {
        // Extraer roles
        if (decodedToken.roles) {
          // El token contiene roles como string separados por coma (ejemplo: "ROLE_ADMIN,ROLE_SOCIO")
          const roles = decodedToken.roles.split(',').map((role: string) => role.trim());
          localStorage.setItem('userRoles', JSON.stringify(roles));
          console.log('Roles extraídos del token:', roles);
        }
        
        // Extraer socioId si existe
        if (decodedToken.socioId) {
          localStorage.setItem('socioId', decodedToken.socioId.toString());
          console.log('SocioId extraído del token:', decodedToken.socioId);
        }
      }
    }
    
    return response.data;
  },

  /**
   * Iniciar OAuth2 con Google - Redirige al backend
   */
  loginWithGoogle: (): void => {
    window.location.href = `${env.API_BASE_URL}/oauth2/authorization/google`;
  },

  /**
   * Procesar callback de OAuth2
   */
  handleOAuth2Callback: (params: URLSearchParams): OAuth2User | { error: string } => {
    const error = params.get('error');
    if (error) {
      return { error: decodeURIComponent(error) };
    }

    const token = params.get('token');
    const personaId = params.get('personaId');
    const email = params.get('email');
    const isNewUser = params.get('isNewUser');

    if (!token || !personaId || !email) {
      return { error: 'Datos de autenticación incompletos' };
    }

    // Guardar datos en localStorage
    localStorage.setItem('authToken', token);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('personaId', personaId);

    // Decodificar JWT inmediatamente para extraer roles y socioId
    const decodedToken = authService.decodeJWT(token);
    console.log('Token OAuth2 decodificado:', decodedToken);
    
    let roles: string[] = [];
    if (decodedToken) {
      // Extraer roles
      if (decodedToken.roles) {
        // El token contiene roles como string separados por coma (ejemplo: "ROLE_ADMIN,ROLE_SOCIO")
        roles = decodedToken.roles.split(',').map((role: string) => role.trim());
        localStorage.setItem('userRoles', JSON.stringify(roles));
        console.log('Roles extraídos del token OAuth2:', roles);
      }
      
      // Extraer socioId si existe
      if (decodedToken.socioId) {
        localStorage.setItem('socioId', decodedToken.socioId.toString());
        console.log('SocioId extraído del token OAuth2:', decodedToken.socioId);
      }
    }

    return {
      token,
      personaId: parseInt(personaId),
      email,
      isNewUser: isNewUser === 'true',
      roles,
    };
  },

  /**
   * Obtener roles del usuario actual
   * Los roles SIEMPRE están en el JWT token, no es necesario hacer llamadas al backend
   */
  getUserRoles: async (): Promise<string[]> => {
    try {
      // Primero intentar obtener roles desde localStorage (ya decodificados del JWT)
      const storedRoles = localStorage.getItem('userRoles');
      if (storedRoles) {
        try {
          const roles = JSON.parse(storedRoles);
          if (Array.isArray(roles) && roles.length > 0) {
            console.log('Roles obtenidos desde localStorage:', roles);
            return roles;
          }
        } catch (parseError) {
          console.error('Error al parsear roles del localStorage:', parseError);
        }
      }

      // Si no hay roles en localStorage, decodificar del token JWT
      // Los roles están SIEMPRE dentro del token según el backend
      const token = localStorage.getItem('authToken');
      if (token) {
        const decodedToken = authService.decodeJWT(token);
        if (decodedToken && decodedToken.roles) {
          // El token contiene roles como string separados por coma
          const roles = decodedToken.roles.split(',').map((role: string) => role.trim());
          localStorage.setItem('userRoles', JSON.stringify(roles));
          console.log('Roles extraídos del token:', roles);
          return roles;
        }
      }

      console.warn('No se pudieron obtener roles del token');
      return [];
    } catch (error) {
      console.error('Error al obtener roles:', error);
      return [];
    }
  },

  /**
   * Verificar si el usuario tiene un rol específico
   */
  hasRole: (role: string): boolean => {
    const rolesStr = localStorage.getItem('userRoles');
    if (!rolesStr) return false;
    
    try {
      const roles = JSON.parse(rolesStr) as string[];
      return roles.includes(role);
    } catch {
      return false;
    }
  },

  /**
   * Obtener roles guardados en localStorage
   */
  getStoredRoles: (): string[] => {
    const rolesStr = localStorage.getItem('userRoles');
    if (!rolesStr) return [];
    
    try {
      return JSON.parse(rolesStr) as string[];
    } catch {
      return [];
    }
  },

  /**
   * Logout
   */
  logout: (): void => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('personaId');
    localStorage.removeItem('userRoles');
  },

  /**
   * Verificar si el usuario está autenticado
   */
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('authToken');
  },

  /**
   * Obtener usuario actual
   */
  getCurrentUser: (): UsuarioResponseDTO | null => {
    const userStr = localStorage.getItem('authUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Validar token
   */
  validateToken: async (): Promise<boolean> => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return false;

      const response = await apiClient.post('/api/auth/validate', null, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      return response.data.valid === true;
    } catch {
      return false;
    }
  },

  /**
   * Obtener información del usuario actual desde el backend
   */
  me: async (): Promise<UsuarioResponseDTO> => {
    const token = localStorage.getItem('authToken');
    const response = await apiClient.get<UsuarioResponseDTO>('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default authService;
