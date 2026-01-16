import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Menu, X, LogIn } from 'lucide-react';
import ROUTES from '@/shared/constants/routes';

const navigation = [
  { name: 'Inicio', href: ROUTES.HOME },
  { name: 'Nosotros', href: ROUTES.NOSOTROS },
  { name: 'Directorio', href: ROUTES.DIRECTORIO },
  { name: 'Afiliación', href: ROUTES.AFILIACION },
  { name: 'Empresas Asociadas', href: ROUTES.BENEFICIOS },
  { name: 'Noticias', href: ROUTES.NOTICIAS },
  { name: 'Contacto', href: ROUTES.CONTACTO },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <motion.header
      layout
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-emerald-100/50' : 'bg-white shadow-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Aumentamos un poco la altura del header para acomodar el logo más grande */}
        <div className="flex items-center justify-between h-24 transition-all duration-300">
          
          {/* Logo y Texto */}
          <Link to={ROUTES.HOME} className="flex items-center space-x-4 group">
            {/* Logo agrandado y con efecto hover sutil */}
            <div className="relative">
                <img 
                src="/logo.jpg" 
                alt="CADET Logo" 
                className="w-16 h-16 object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.05))' }}
                />
            </div>
            
            {/* Tipografía mejorada estilo Enterprise */}
            <div className="hidden sm:flex flex-col justify-center">
              <h1 className="text-xl font-extrabold text-slate-900 leading-none tracking-tight group-hover:text-emerald-900 transition-colors">
                Colegio de Administradores
              </h1>
              <span className="text-sm font-medium text-slate-500 leading-snug">
                de Empresas
              </span>
              <div className="flex items-center mt-1">
                <span className="h-px w-6 bg-emerald-500 mr-2"></span>
                <p className="text-[10px] uppercase tracking-widest font-bold text-emerald-600">
                    Tarija, Bolivia
                </p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="relative group px-3 py-2"
              >
                <span className={`text-sm font-medium transition-colors duration-300 ${
                  isActive(item.href)
                    ? 'text-emerald-700'
                    : 'text-slate-600 group-hover:text-emerald-600'
                }`}>
                  {item.name}
                </span>
                
                {/* Indicador activo sutil */}
                {isActive(item.href) && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Oficina Virtual Button - MEJORADO */}
            <Link to={ROUTES.LOGIN} className="hidden lg:block">
              <Button 
                className="
                    bg-emerald-600 hover:bg-emerald-700 
                    text-white font-semibold 
                    shadow-lg shadow-emerald-600/20 
                    border border-emerald-500/50
                    hover:shadow-emerald-600/30 hover:-translate-y-0.5 
                    transition-all duration-300
                    h-11 px-6 rounded-lg
                "
              >
                <LogIn className="w-4 h-4 mr-2" />
                Oficina Virtual
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-7 h-7 transition-transform rotate-90 duration-300" />
              ) : (
                <Menu className="w-7 h-7 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden border-t border-slate-100 overflow-hidden bg-white/95 backdrop-blur-md"
            >
              <nav className="flex flex-col p-4 space-y-2">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                        isActive(item.href)
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4 mt-2 border-t border-slate-100"
                >
                  <Link
                    to={ROUTES.LOGIN}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full"
                  >
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-md h-12 text-lg">
                      <LogIn className="w-5 h-5 mr-2" />
                      Oficina Virtual
                    </Button>
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

export default Navbar;