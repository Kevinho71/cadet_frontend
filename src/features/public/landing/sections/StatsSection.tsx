import { Building2, Calendar, Briefcase, Handshake } from 'lucide-react';
import { STATS } from '@/shared/constants/mockData';

const iconMap = {
  users: Building2,
  calendar: Calendar,
  building: Briefcase,
  handshake: Handshake,
};

export function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl shadow-lg flex items-center justify-center">
            <Building2 className="w-8 h-8 text-emerald-800" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {STATS.map((stat) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];
            return (
              <div
                key={stat.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
