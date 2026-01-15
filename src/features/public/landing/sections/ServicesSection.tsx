import { Users, GraduationCap, Award, Briefcase, Gift, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SERVICES } from '@/shared/constants/mockData';
import { Link } from 'react-router-dom';
import ROUTES from '@/shared/constants/routes';

const iconMap = {
  users: Users,
  'graduation-cap': GraduationCap,
  award: Award,
  briefcase: Briefcase,
  gift: Gift,
  'trending-up': TrendingUp,
};

export function ServicesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Servicios y Beneficios
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fortalecemos tu perfil profesional y ofrecemos herramientas para tu crecimiento laboral.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center group"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-green-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-900 transition-colors">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link to={ROUTES.BENEFICIOS}>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Ver Todos los Servicios
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
