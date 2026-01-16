import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Calendar, Award, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { INSTITUCION, STATS, DIRECTORIO_EJECUTIVO, HISTORIA } from '@/shared/constants/mockData';

const memberImages = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=387&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=387&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=388&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?q=80&w=387&auto=format&fit=crop',
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export function NosotrosPage() {
  return (
    <div className="nosotros-page">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
            alt="Profesionales"
            className="w-full h-full object-cover"
          />
          {/* Green Overlay */}
          <div className="absolute inset-0 bg-green-800/25" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Institucional
            </h1>
            <p className="text-xl text-white/95 leading-relaxed">
              Somos el Colegio de Administradores de Empresas del Departamento de Tarija (CADET), dedicados al desarrollo profesional y la excelencia empresarial en nuestra región.
            </p>
          </div>
        </div>
      </section>

      {/* Misión, Visión, Valores */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                {INSTITUCION.mision.titulo}
              </h3>
              <p className="leading-relaxed text-gray-600">
                {INSTITUCION.mision.descripcion}
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                {INSTITUCION.vision.titulo}
              </h3>
              <p className="leading-relaxed text-gray-600">
                {INSTITUCION.vision.descripcion}
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                {INSTITUCION.valores.titulo}
              </h3>
              <p className="leading-relaxed text-gray-600">
                {INSTITUCION.valores.descripcion}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestro Impacto
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {STATS.map((stat) => (
              <div
                key={stat.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Directorio Ejecutivo */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Directorio Ejecutivo 2024-2026
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Profesionales comprometidos con la institucionalidad y el desarrollo del gremio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {DIRECTORIO_EJECUTIVO.map((member, index) => (
              <div key={member.id} className="text-center group">
                <div className="relative inline-block mb-4">
                  <div className="w-32 h-32 rounded-full ring-4 ring-primary ring-offset-4 overflow-hidden">
                    <img
                      src={memberImages[index]}
                      alt={member.nombre}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{member.nombre}</h3>
                <Badge className="bg-primary/10 text-primary border-0 hover:bg-primary/20 mb-2">
                  {member.cargo}
                </Badge>
                {member.periodo && (
                  <p className="text-sm text-gray-500">{member.periodo}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Historia */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-20 bg-gradient-to-br from-green-50 to-emerald-50"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestra Historia
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {HISTORIA.map((evento, index) => (
                <div
                  key={evento.id}
                  className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="text-2xl font-bold text-primary mb-2">{evento.anio}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{evento.titulo}</h3>
                    <p className="text-gray-600 leading-relaxed">{evento.descripcion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default NosotrosPage;
