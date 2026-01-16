import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-primary/10' : 'bg-white shadow-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center space-x-3">
            <img 
              src="/logo.jpg" 
              alt="CADET Logo" 
              className="w-12 h-12 object-contain"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                Colegio de Administradores
                <br />
                <span className="text-sm font-normal text-gray-600">de Empresas</span>
              </h1>
              <p className="text-xs text-primary font-medium">Tarija, Bolivia</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="relative group"
              >
                <span className={`px-4 py-2 block text-sm font-medium transition-all duration-300 group-hover:scale-105 ${
                  isActive(item.href)
                    ? 'text-primary'
                    : 'text-gray-600 hover:text-primary'
                }`}>
                  {item.name}
                </span>
                {isActive(item.href) && (
                  <div className="absolute bottom-0 left-5 right-5 h-1 bg-emerald-800 rounded-t-full animate-in slide-in-from-bottom-2 duration-300"></div>
                )}
                <div className="absolute bottom-0 left-5 right-5 h-1 bg-primary rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></div>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-primary/10 hover:scale-110 transition-all duration-300 hover:shadow-md"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-45" /> : <Moon className="w-5 h-5 transition-transform duration-300 hover:rotate-12" />}
            </button>

            {/* Oficina Virtual Button - Desktop */}
            <Link to={ROUTES.LOGIN} className="hidden lg:block">
              <Button className="bg-emerald hover:bg-emerald/90">
                <LogIn className="w-4 h-4 mr-2" />
                Oficina Virtual
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-primary/5 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t animate-in slide-in-from-top-4 duration-300">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to={ROUTES.LOGIN}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4"
              >
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <LogIn className="w-4 h-4 mr-2" />
                  Oficina Virtual
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
