import { Navigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import ROUTES from '@/shared/constants/routes';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
  redirectTo?: string;
}

export function ProtectedRoute({ 
  children, 
  requiredRole,
  redirectTo = ROUTES.LOGIN 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, hasRole } = useAuth();

  // Mostrar loading mientras verifica autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  // Si requiere un rol específico, verificar
  if (requiredRole && !hasRole(requiredRole)) {
    // Si tiene otro rol válido, redirigir a su página
    const roles = localStorage.getItem('userRoles');
    if (roles) {
      const userRoles = JSON.parse(roles);
      if (userRoles.includes('ROLE_ADMIN')) {
        return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
      } else if (userRoles.includes('ROLE_SOCIO')) {
        return <Navigate to={ROUTES.DASHBOARD} replace />;
      }
    }
    
    // Si no tiene roles válidos, redirigir al home
    return <Navigate to={ROUTES.HOME} replace />;
  }

  // Usuario autenticado y con el rol correcto
  return <>{children}</>;
}

export default ProtectedRoute;
