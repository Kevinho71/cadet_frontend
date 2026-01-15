import { Button } from '@/components/ui/button';
import { Building2, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ROUTES from '@/shared/constants/routes';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-800 rounded-2xl mb-6 shadow-lg">
            <Building2 className="w-10 h-10 text-white" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Impulsa tu Carrera Profesional
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Únete al CADET y forma parte de la red de profesionales más influyente de Tarija.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={ROUTES.DIRECTORIO}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Search className="w-5 h-5 mr-2 text-green-800" />
                Buscar Colegiado
              </Button>
            </Link>
            <Link to={ROUTES.AFILIACION}>
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                Afiliarse Ahora
                <ArrowRight className="w-5 h-5 ml-2 text-white" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
