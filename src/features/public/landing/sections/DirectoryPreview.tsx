import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { DIRECTORIO_EJECUTIVO } from '@/shared/constants/mockData';

const memberImages = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=387&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=387&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=388&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=387&auto=format&fit=crop',
];

export function DirectoryPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Directorio Ejecutivo
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Profesionales comprometidos con la institucionalidad y el desarrollo del gremio.
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DIRECTORIO_EJECUTIVO.map((member, index) => (
            <div
              key={member.id}
              className="text-center group"
            >
              {/* Avatar with Ring */}
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 rounded-full ring-4 ring-primary ring-offset-4 overflow-hidden">
                  <img
                    src={memberImages[index]}
                    alt={member.nombre}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Info */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">{member.nombre}</h3>
              <Badge className="bg-green-100 text-green-800 border border-green-200 hover:bg-green-200 mb-3 font-semibold">
                {member.cargo}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DirectoryPreview;
