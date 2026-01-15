import { Button } from '@/components/ui/button';
import { Search, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ROUTES from '@/shared/constants/routes';

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
          alt="Profesionales trabajando"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/45 via-green-900/40 to-green-900/35" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Liderazgo, Gestión y Excelencia Profesional
          </h1>
          <p className="text-lg md:text-xl text-white/95 mb-8 leading-relaxed drop-shadow-md">
            El Colegio de Administradores de Empresas de Tarija (CADET) conecta a profesionales
            certificados con organizaciones que buscan eficiencia y crecimiento. Impulsamos el
            desarrollo empresarial de la región.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to={ROUTES.DIRECTORIO}>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-primary hover:bg-gray-100 shadow-lg"
              >
                <Search className="w-5 h-5 mr-2" />
                Buscar Administrador
              </Button>
            </Link>
            <Link to={ROUTES.AFILIACION}>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10"
              >
                <UserPlus className="w-5 h-5 mr-2" />
                Quiero Afiliarme
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}

export default HeroSection;
