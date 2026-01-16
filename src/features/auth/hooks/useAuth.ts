import { useEffect, useState } from 'react';
import { authService } from '@/shared/api/authService';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [roles, setRoles] = useState<string[]>([]);

  const checkAuth = async () => {
    setIsLoading(true);
    
    const authenticated = authService.isAuthenticated();
    setIsAuthenticated(authenticated);

    if (authenticated) {
      // Intentar obtener roles desde localStorage primero
      const storedRoles = authService.getStoredRoles();
      
      if (storedRoles.length > 0) {
        setRoles(storedRoles);
      } else {
        // Si no hay roles en localStorage, obtenerlos del backend
        try {
          const fetchedRoles = await authService.getUserRoles();
          setRoles(fetchedRoles);
        } catch (error) {
          console.error('Error al obtener roles:', error);
          setRoles([]);
        }
      }
    }

    setIsLoading(false);
  };

  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true);
      
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);

      if (authenticated) {
        // Intentar obtener roles desde localStorage primero
        const storedRoles = authService.getStoredRoles();
        
        if (storedRoles.length > 0) {
          setRoles(storedRoles);
        } else {
          // Si no hay roles en localStorage, obtenerlos del backend
          try {
            const fetchedRoles = await authService.getUserRoles();
            setRoles(fetchedRoles);
          } catch (error) {
            console.error('Error al obtener roles:', error);
            setRoles([]);
          }
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  const hasRole = (role: string): boolean => {
    return roles.includes(role);
  };

  const isAdmin = (): boolean => {
    return hasRole('ROLE_ADMIN');
  };

  const isSocio = (): boolean => {
    return hasRole('ROLE_SOCIO');
  };

  const login = async (credentials: { username: string; password: string }) => {
    try {
      await authService.login(credentials);
      
      // Obtener roles desde el backend después del login
      const userRoles = await authService.getUserRoles();
      
      setIsAuthenticated(true);
      setRoles(userRoles);
      
      return { success: true, roles: userRoles };
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return { 
        success: false, 
        error: err.response?.data?.message || 'Error al iniciar sesión' 
      };
    }
  };

  const logout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setRoles([]);
  };

  return {
    isAuthenticated,
    isLoading,
    roles,
    hasRole,
    isAdmin,
    isSocio,
    login,
    logout,
    checkAuth,
  };
}

export default useAuth;
