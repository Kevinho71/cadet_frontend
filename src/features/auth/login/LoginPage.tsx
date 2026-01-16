import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, User, Lock, LogIn, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ROUTES from '@/shared/constants/routes';
import { authService } from '@/shared/api/authService';

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await authService.login({
        username: formData.username,
        password: formData.password,
      });

      const roles = await authService.getUserRoles();
      
      if (roles.includes('ROLE_ADMIN')) {
        navigate(ROUTES.ADMIN_DASHBOARD);
      } else if (roles.includes('ROLE_SOCIO')) {
        navigate(ROUTES.DASHBOARD);
      } else {
        navigate(ROUTES.HOME);
      }
    } catch (err: unknown) {
      console.error('Error en login:', err);
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Error al iniciar sesión. Verifica tus credenciales.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    authService.loginWithGoogle();
  };

  return (
    <div className="login-page min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900">
      {/* CAMBIO 1: Imagen de fondo difuminada */}
      <div className="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1920&auto=format&fit=crop" 
            alt="Background office" 
            // blur-2xl para un difuminado fuerte, scale-110 para evitar bordes blancos por el blur
            className="w-full h-full object-cover filter blur-2xl scale-110 opacity-60"
        />
        {/* Overlay oscuro para mejorar contraste */}
        <div className="absolute inset-0 bg-green/40" />
      </div>

      <div className="max-w-[400px] w-full relative z-10 p-6">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-4">
            {/* CAMBIO 5: rounded-md para hacerlo más cuadrado */}
            <div className="p-2 bg-emerald-600 rounded-md shadow-lg shadow-emerald-600/20">
                <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight font-mono">CADET</span>
          </div>
          <h1 className="text-xl font-semibold text-white">Bienvenido</h1>
        </div>

        {/* Login Card */}
        {/* CAMBIO 5: rounded-lg en lugar de 3xl para que sea más cuadrada */}
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl p-6 border border-white/50 relative overflow-hidden">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Usuario Field */}
            <div className="space-y-1.5">
              {/* CAMBIO 2: Label solo dice "Usuario" */}
              <Label htmlFor="username" className="text-gray-700 font-medium text-sm ml-1">Usuario</Label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-600 transition-colors">
                  <User className="w-5 h-5" />
                </div>
                <Input
                  id="username"
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  // CAMBIO 5: rounded-md en inputs
                  className="pl-10 h-10 bg-white border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 rounded-md transition-all shadow-sm"
                  placeholder="Ingresa tu usuario"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <Label htmlFor="password"className="text-gray-700 font-medium text-sm">Contraseña</Label>
              </div>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-600 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  // CAMBIO 5: rounded-md en inputs
                  className="pl-10 pr-10 h-10 bg-white border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 rounded-md transition-all shadow-sm font-medium tracking-wider"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-2"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="text-right">
                  <button
                    type="button"
                    tabIndex={-1}
                    className="text-xs text-emerald-700 hover:text-emerald-800 font-medium transition-colors focus:outline-none hover:underline"
                  >
                    ¿Olvidaste la contraseña?
                  </button>
              </div>
            </div>

            {/* Login Button */}
            {/* CAMBIO 3: El texto solo dice "Acceder". CAMBIO 5: rounded-md */}
            <Button 
              type="submit" 
              size="lg" 
              className="w-full h-10 bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-sm rounded-md transition-all duration-200 mt-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verificando...</span>
                </>
              ) : (
                <span>Acceder</span>
              )}
            </Button>
            
             {/* Divider */}
             <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2 text-gray-400">O</span>
              </div>
            </div>


            {/* Google Button */}
            {/* CAMBIO 4: Texto "Acceder con Google". CAMBIO 5: rounded-md */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full h-10 bg-white hover:bg-gray-50 border-gray-300 text-gray-700 font-medium rounded-md transition-all shadow-sm flex items-center justify-center"
              onClick={handleGoogleLogin}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Acceder con Google
            </Button>
          </form>

           {/* Error Message */}
           {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-md flex items-center gap-3 text-sm text-red-600 animate-in fade-in">
                  <ShieldCheck className="w-5 h-5 shrink-0 text-red-500" />
                  <p>{error}</p>
              </div>
            )}
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center">
          <Link 
            to={ROUTES.HOME} 
            className="inline-flex items-center text-sm text-white/70 hover:text-white transition-colors font-medium gap-2 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage; 