import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { NOTICIAS, EVENTOS } from '@/shared/constants/mockData';

const newsImages = [
  'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
];

const eventImages = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop',
];

const categorias = ['Todas', 'Institucional', 'Capacitación', 'Eventos', 'Convenios'];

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

export function NoticiasPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNoticias = NOTICIAS.filter((noticia) => {
    const matchesCategory =
      selectedCategory === 'Todas' || noticia.categoria === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      noticia.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      noticia.resumen.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="noticias-page">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop"
            alt="Noticias y eventos"
            className="w-full h-full object-cover"
          />
          {/* Green Overlay */}
          <div className="absolute inset-0 bg-green-800/25" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Noticias y Eventos
            </h1>
            <p className="text-xl text-white/95 leading-relaxed mb-8">
              Mantente informado sobre las últimas novedades del sector empresarial, actividades
              institucionales y capacitaciones del CADET.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar noticias..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-8 bg-white border-b"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categorias.map((categoria) => (
              <Button
                key={categoria}
                variant={selectedCategory === categoria ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(categoria)}
                className={
                  selectedCategory === categoria
                    ? 'bg-primary hover:bg-primary/90'
                    : ''
                }
              >
                {categoria}
              </Button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Noticias Grid */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Actualidad Institucional
            </h2>
            <p className="text-lg text-gray-600">
              Información relevante para el desarrollo de la profesión y comunicados oficiales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNoticias.map((noticia, index) => (
              <div
                key={noticia.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={newsImages[index % newsImages.length]}
                    alt={noticia.titulo}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-white border-0">
                    {noticia.categoria}
                  </Badge>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(noticia.fecha).toLocaleDateString('es-ES', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {noticia.titulo}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{noticia.resumen}</p>
                  <button className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center">
                    LEER MÁS
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNoticias.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No se encontraron noticias con los criterios seleccionados.
              </p>
            </div>
          )}
        </div>
      </motion.section>

      {/* Eventos Próximos */}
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
              Agenda de Eventos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Participa en nuestras actividades de formación continua y networking profesional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {EVENTOS.map((evento, index) => (
              <div
                key={evento.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200"
              >
                <div className="relative h-40 mb-4 rounded-xl overflow-hidden">
                  <img
                    src={eventImages[index % eventImages.length]}
                    alt={evento.titulo}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Badge className="bg-primary/10 text-primary border-0 hover:bg-primary/20 mb-3 uppercase text-xs font-bold">
                  {evento.tipo}
                </Badge>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{evento.titulo}</h3>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    {new Date(evento.fecha).toLocaleDateString('es-ES', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                    })}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-primary" />
                    {evento.hora}
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Inscribirse
                </Button>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default NoticiasPage;
