import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authService } from '@/shared/api/authService';
import ROUTES from '@/shared/constants/routes';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function OAuth2CallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState<string>('');
  const [isNewUser, setIsNewUser] = useState<boolean>(false);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Procesar parámetros del callback
        const result = authService.handleOAuth2Callback(searchParams);

        // Verificar si hay error
        if ('error' in result) {
          setStatus('error');
          setMessage(result.error);
          return;
        }

        // Login exitoso
        setIsNewUser(result.isNewUser);
        
        // Obtener roles del usuario
        const roles = await authService.getUserRoles();
        
        if (roles.length === 0) {
          setStatus('error');
          setMessage('No se pudieron obtener los roles del usuario');
          return;
        }

        // Mostrar mensaje de éxito
        setStatus('success');
        if (result.isNewUser) {
          setMessage('¡Cuenta vinculada exitosamente! Ahora puedes usar Google para acceder.');
        } else {
          setMessage('¡Bienvenido de nuevo!');
        }

        // Redirigir después de 2 segundos según el rol
        setTimeout(() => {
          if (roles.includes('ROLE_ADMIN')) {
            navigate(ROUTES.ADMIN_DASHBOARD);
          } else if (roles.includes('ROLE_SOCIO')) {
            navigate(ROUTES.DASHBOARD);
          } else {
            navigate(ROUTES.HOME);
          }
        }, 2000);

      } catch (error: unknown) {
        console.error('Error procesando callback:', error);
        setStatus('error');
        setMessage('Error al procesar la autenticación. Por favor, intenta nuevamente.');
      }
    };

    handleCallback();
  }, [searchParams, navigate]);

  const handleRetry = () => {
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6">
            {status === 'loading' && (
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            )}
            {status === 'success' && (
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            )}
            {status === 'error' && (
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                <XCircle className="w-12 h-12 text-red-600" />
              </div>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {status === 'loading' && 'Procesando autenticación...'}
            {status === 'success' && (isNewUser ? '¡Cuenta Vinculada!' : '¡Bienvenido de nuevo!')}
            {status === 'error' && 'Acceso Denegado'}
          </h1>

          {/* Message */}
          <div className="mb-6">
            {status === 'loading' && (
              <p className="text-gray-600">
                Por favor espera mientras verificamos tu cuenta...
              </p>
            )}
            
            {status === 'success' && (
              <div className="space-y-2">
                <p className="text-green-600 font-medium">{message}</p>
                {isNewUser && (
                  <p className="text-sm text-gray-600">
                    Tu cuenta de Google ha sido vinculada exitosamente.
                  </p>
                )}
                <p className="text-sm text-gray-500">
                  Redirigiendo al dashboard...
                </p>
              </div>
            )}
            
            {status === 'error' && (
              <div className="space-y-3">
                <p className="text-red-600 font-medium">{message}</p>
                {message.includes('no está registrada') && (
                  <div className="p-4 bg-gray-50 rounded-lg text-left">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>¿Qué significa esto?</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      Tu cuenta de Google no está registrada en el sistema CADET.
                      Para acceder, primero debes ser registrado como socio activo.
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Contacta al administrador para más información.
                    </p>
                  </div>
                )}
                <Button 
                  onClick={handleRetry}
                  className="w-full mt-4"
                  variant="default"
                >
                  Volver al Login
                </Button>
              </div>
            )}
          </div>

          {/* Loading indicator */}
          {status === 'loading' && (
            <div className="flex justify-center">
              <div className="space-y-2">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OAuth2CallbackPage;
