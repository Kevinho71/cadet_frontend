import { Target, Eye, ShieldCheck } from 'lucide-react';
import { INSTITUCION } from '@/shared/constants/mockData';

const iconMap = {
  target: Target,
  eye: Eye,
  'shield-check': ShieldCheck,
};

const items = [
  {
    ...INSTITUCION.mision,
    bgColor: 'bg-green-50',
    iconBgColor: 'bg-green-800',
    iconColor: 'text-white',
  },
  {
    ...INSTITUCION.vision,
    bgColor: 'bg-emerald-50',
    iconBgColor: 'bg-emerald-800',
    iconColor: 'text-white',
  },
  {
    ...INSTITUCION.valores,
    bgColor: 'bg-emerald-50',
    iconBgColor: 'bg-green-800',
    iconColor: 'text-white',
  },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Acerca del CADET
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Somos la institución que agrupa, representa y certifica a los profesionales en
            administración de empresas en el departamento de Tarija.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => {
            const Icon = iconMap[item.icono as keyof typeof iconMap];
            return (
              <div
                key={item.titulo}
                className={`${item.bgColor} rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow`}
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 ${item.iconBgColor} rounded-full flex items-center justify-center mb-6`}
                >
                  <Icon className={`w-8 h-8 ${item.iconColor || item.textColor || 'text-primary'}`} />
                </div>

                {/* Content */}
                <h3 className={`text-2xl font-bold mb-4 ${item.textColor || 'text-gray-900'}`}>
                  {item.titulo}
                </h3>
                <p className={`leading-relaxed ${item.descColor || 'text-gray-600'}`}>
                  {item.descripcion}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
