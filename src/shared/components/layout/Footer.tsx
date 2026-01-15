import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import ROUTES from '@/shared/constants/routes';
import { CONTACTO } from '@/shared/constants/mockData';

const quickLinks = [
  { name: 'Inicio', href: ROUTES.HOME },
  { name: 'Directorio de Socios', href: ROUTES.DIRECTORIO },
  { name: 'Noticias y Eventos', href: ROUTES.NOTICIAS },
  { name: 'Club de Beneficios', href: ROUTES.BENEFICIOS },
  { name: 'Afiliación', href: ROUTES.AFILIACION },
  { name: 'Institucional', href: ROUTES.NOSOTROS },
  { name: 'Contacto', href: ROUTES.CONTACTO },
  { name: 'Oficina Virtual', href: ROUTES.LOGIN, highlight: true },
];

const legalLinks = [
  { name: 'Términos y Condiciones', href: '#' },
  { name: 'Política de Privacidad', href: '#' },
  { name: 'Estatutos CADET', href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - Brand */}
          <div>
            <Link to={ROUTES.HOME} className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo.jpg" 
                alt="CADET Logo" 
                className="w-14 h-14 object-contain"
              />
            </Link>
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Colegio de Administradores de Empresas
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Impulsando el liderazgo, la ética empresarial y la excelencia en la gestión de
              nuestros profesionales en el departamento de Tarija.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-primary/10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-primary/10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-primary/10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-primary/10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Enlaces Rápidos */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className={`text-sm transition-colors ${
                      link.highlight
                        ? 'text-primary font-semibold hover:text-primary/80'
                        : 'text-gray-600 hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contacto */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-600">
                  <p>{CONTACTO.direccion}</p>
                  <p className="text-primary font-medium">{CONTACTO.ciudad}</p>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href={`tel:${CONTACTO.telefono}`}
                  className="text-sm text-gray-600 hover:text-primary transition-colors"
                >
                  {CONTACTO.telefono}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href={`mailto:${CONTACTO.email}`}
                  className="text-sm text-gray-600 hover:text-primary transition-colors"
                >
                  {CONTACTO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t bg-gray-50">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-gray-600">
            © {new Date().getFullYear()} CADET - Colegio de Administradores de Empresas de Tarija.
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
