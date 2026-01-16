import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Search,
  Users,
  MapPin,
  Briefcase,
  Building2,
  Award,
  Filter,
  Globe,
  Linkedin,
  Facebook,
  Instagram,
  MessageCircle,
  Calendar,
  ArrowLeft,
  Phone,
  ChevronDown,
} from 'lucide-react';
import { perfilService } from '@/shared/api/perfilService';
import { catalogsService } from '@/shared/api/catalogsService';
import type { PerfilSocioResponseDTO, SectorResponseDTO, EspecialidadResponseDTO } from '@/shared/types/api.types';
import env from '@/config/env';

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

export function DirectorioPage() {
  const [perfiles, setPerfiles] = useState<PerfilSocioResponseDTO[]>([]);
  const [filteredPerfiles, setFilteredPerfiles] = useState<PerfilSocioResponseDTO[]>([]);
  const [sectores, setSectores] = useState<SectorResponseDTO[]>([]);
  const [especialidades, setEspecialidades] = useState<EspecialidadResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPerfil, setSelectedPerfil] = useState<PerfilSocioResponseDTO | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('Todos');
  const [selectedEspecialidad, setSelectedEspecialidad] = useState<string>('Todas');
  const [showAllSectores, setShowAllSectores] = useState(false);
  const [showAllEspecialidades, setShowAllEspecialidades] = useState(false);

  // Construir URL completa de imagen
  const getImageUrl = (url: string | null | undefined) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${env.API_BASE_URL}${url}`;
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [perfilesData, sectoresData, especialidadesData] = await Promise.all([
          perfilService.getPublicProfiles(),
          catalogsService.sectores.getActive(),
          catalogsService.especialidades.getActive(),
        ]);
        setPerfiles(perfilesData);
        setFilteredPerfiles(perfilesData);
        setSectores(sectoresData);
        setEspecialidades(especialidadesData);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Error al cargar los datos. Por favor, intenta más tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filtrar perfiles cuando cambian los filtros
  useEffect(() => {
    let filtered = [...perfiles];

    // Filtrar por búsqueda (búsqueda amplia en todos los campos)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (perfil) => {
          const especialidadesTexto = perfil.especialidades?.map(e => e.nombre).join(' ').toLowerCase() || '';
          const sectoresTexto = perfil.sectores?.map(s => s.nombre).join(' ').toLowerCase() || '';
          const serviciosTexto = perfil.servicios?.map(s => s.nombre).join(' ').toLowerCase() || '';
          const idiomasTexto = perfil.idiomas?.map(i => i.idioma.nombre).join(' ').toLowerCase() || '';
          
          return (
            perfil.nombre?.toLowerCase().includes(query) ||
            perfil.tituloProfesional?.toLowerCase().includes(query) ||
            perfil.ciudad?.toLowerCase().includes(query) ||
            perfil.zona?.toLowerCase().includes(query) ||
            perfil.resumenProfesional?.toLowerCase().includes(query) ||
            perfil.email?.toLowerCase().includes(query) ||
            perfil.telefono?.toLowerCase().includes(query) ||
            especialidadesTexto.includes(query) ||
            sectoresTexto.includes(query) ||
            serviciosTexto.includes(query) ||
            idiomasTexto.includes(query)
          );
        }
      );
    }

    // Filtrar por sector
    if (selectedSector !== 'Todos') {
      filtered = filtered.filter((perfil) =>
        perfil.sectores?.some(s => s.nombre === selectedSector)
      );
    }

    // Filtrar por especialidad
    if (selectedEspecialidad !== 'Todas') {
      filtered = filtered.filter((perfil) =>
        perfil.especialidades?.some(e => e.nombre === selectedEspecialidad)
      );
    }

    setFilteredPerfiles(filtered);
  }, [searchQuery, selectedSector, selectedEspecialidad, perfiles]);

  const getInitials = (perfil: PerfilSocioResponseDTO) => {
    if (perfil.nombre) {
      const palabras = perfil.nombre.split(' ');
      if (palabras.length >= 2) {
        return `${palabras[0].charAt(0)}${palabras[palabras.length - 1].charAt(0)}`.toUpperCase();
      }
      return perfil.nombre.substring(0, 2).toUpperCase();
    }
    const titulo = perfil.tituloProfesional || '';
    const palabras = titulo.split(' ');
    if (palabras.length >= 2) {
      return `${palabras[0].charAt(0)}${palabras[1].charAt(0)}`.toUpperCase();
    }
    return titulo.substring(0, 2).toUpperCase();
  };

  const handleViewProfile = (perfil: PerfilSocioResponseDTO) => {
    setSelectedPerfil(perfil);
    // Incrementar visualizaciones
    if (perfil.id) {
      perfilService.incrementViews(perfil.id);
    }
    // Scroll to top
    window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
    setSelectedPerfil(null);
  };

  // Si hay un perfil seleccionado, mostrar vista de perfil completo
  if (selectedPerfil) {
    return (
      <div className="perfil-view bg-white min-h-screen">
        {/* Header con botón volver */}
        <div className="border-b bg-gray-50">
          <div className="container mx-auto px-4 py-4">
            <Button
              variant="ghost"
              onClick={handleBackToList}
              className="text-primary hover:text-primary/80"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al listado
            </Button>
          </div>
        </div>

        {/* Banner */}
        {selectedPerfil.fotoBannerUrl && (
          <div className="relative h-48 md:h-64 w-full overflow-hidden bg-gray-200">
            <img
              src={getImageUrl(selectedPerfil.fotoBannerUrl)}
              alt="Banner"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Contenido Principal */}
        <div className="container mx-auto px-4 pb-16">
          {/* Header con Avatar y Info Principal */}
          <div className="relative -mt-16 md:-mt-20 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                  <AvatarImage src={getImageUrl(selectedPerfil.fotoPerfilUrl)} />
                  <AvatarFallback className="bg-primary text-white text-3xl font-bold">
                    {getInitials(selectedPerfil)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  {selectedPerfil.nombre && (
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">
                      {selectedPerfil.nombre}
                    </h1>
                  )}
                  <p className="text-lg text-primary font-semibold mb-2">
                    {selectedPerfil.tituloProfesional}
                  </p>
                  {selectedPerfil.especialidades && selectedPerfil.especialidades.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {selectedPerfil.especialidades.slice(0, 3).map((esp) => (
                        <Badge key={esp.id} className="bg-primary text-black text-sm px-3 py-1">
                          {esp.nombre}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      {selectedPerfil.ciudad}
                      {selectedPerfil.zona ? ` - ${selectedPerfil.zona}` : ''}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {selectedPerfil.anosExperiencia} años exp.
                    </div>
                    <div className="flex items-center capitalize">
                      <Building2 className="w-4 h-4 mr-2 text-primary" />
                      {selectedPerfil.modalidadTrabajo}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grid de Contenido */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Columna Principal */}
            <div className="lg:col-span-2 space-y-6">
              {/* Perfil Profesional */}
              {selectedPerfil.resumenProfesional && (
                <div className="bg-white rounded-xl p-6 shadow-md border">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Briefcase className="w-5 h-5 mr-2 text-primary" />
                    Perfil Profesional
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedPerfil.resumenProfesional}
                  </p>
                </div>
              )}

              {/* Áreas de Expertise */}
              {selectedPerfil.especialidades && selectedPerfil.especialidades.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-md border">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-primary" />
                    Áreas de Expertise
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {selectedPerfil.especialidades.map((esp) => (
                      <Badge
                        key={esp.id}
                        variant="outline"
                        className="bg-green-50 border-primary/30 px-3 py-1"
                      >
                        {esp.nombre}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Servicios Profesionales */}
              {selectedPerfil.servicios && selectedPerfil.servicios.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-md border">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Briefcase className="w-5 h-5 mr-2 text-primary" />
                    Servicios Profesionales
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedPerfil.servicios.map((servicio) => (
                      <div
                        key={servicio.id}
                        className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                      >
                        <p className="font-semibold text-gray-900 mb-2">{servicio.nombre}</p>
                        {servicio.descripcion && (
                          <p className="text-sm text-gray-600 mb-2">{servicio.descripcion}</p>
                        )}
                        {servicio.categoria && (
                          <Badge variant="outline" className="text-xs">
                            {servicio.categoria}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Idiomas */}
              {selectedPerfil.idiomas && selectedPerfil.idiomas.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-md border">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Globe className="w-5 h-5 mr-2 text-primary" />
                    Idiomas
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {selectedPerfil.idiomas.map((idioma) => (
                      <div
                        key={idioma.id}
                        className="bg-gray-50 rounded-lg px-4 py-3 border"
                      >
                        <p className="font-semibold text-gray-900">{idioma.idioma.nombre}</p>
                        <p className="text-sm text-gray-600">{idioma.nivel}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Enfoque por Sector */}
              {selectedPerfil.sectores && selectedPerfil.sectores.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-md border">
                  <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
                    Enfoque por Sector
                  </h3>
                  <div className="space-y-2">
                    {selectedPerfil.sectores.map((sector) => (
                      <Badge
                        key={sector.id}
                        variant="outline"
                        className="w-full justify-start bg-primary/5 border-primary/30 py-2 px-3"
                      >
                        {sector.nombre}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Modalidad */}
              <div className="bg-white rounded-xl p-6 shadow-md border">
                <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">Modalidad</h3>
                <p className="text-gray-700 capitalize">{selectedPerfil.modalidadTrabajo}</p>
              </div>

              {/* Ubicación */}
              <div className="bg-white rounded-xl p-6 shadow-md border">
                <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">Ubicación</h3>
                <p className="text-gray-700">{selectedPerfil.ciudad}</p>
                {selectedPerfil.zona && (
                  <p className="text-sm text-gray-600 mt-1">{selectedPerfil.zona}</p>
                )}
              </div>

              {/* Contactar Ahora */}
              {selectedPerfil.permiteContacto && (
                <div className="bg-primary/5 rounded-xl p-6 shadow-md border border-primary/30">
                  <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">
                    Contactar Ahora
                  </h3>
                  <div className="space-y-3">
                    {selectedPerfil.telefono && (
                      <Button
                        className="w-full justify-start bg-primary hover:bg-primary/90"
                        asChild
                      >
                        <a href={`tel:${selectedPerfil.telefono}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          {selectedPerfil.telefono}
                        </a>
                      </Button>
                    )}
                    {selectedPerfil.email && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-white"
                        asChild
                      >
                        <a href={`mailto:${selectedPerfil.email}`}>
                          <Globe className="w-4 h-4 mr-2" />
                          {selectedPerfil.email}
                        </a>
                      </Button>
                    )}
                    {selectedPerfil.whatsapp && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-white"
                        asChild
                      >
                        <a
                          href={`https://wa.me/${selectedPerfil.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          WhatsApp
                        </a>
                      </Button>
                    )}
                    {selectedPerfil.linkedinUrl && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-white"
                        asChild
                      >
                        <a
                          href={selectedPerfil.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="w-4 h-4 mr-2" />
                          LinkedIn
                        </a>
                      </Button>
                    )}
                    {selectedPerfil.facebookUrl && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-white"
                        asChild
                      >
                        <a
                          href={selectedPerfil.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Facebook className="w-4 h-4 mr-2" />
                          Facebook
                        </a>
                      </Button>
                    )}
                    {selectedPerfil.instagramUrl && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-white"
                        asChild
                      >
                        <a
                          href={selectedPerfil.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Instagram
                        </a>
                      </Button>
                    )}
                    {selectedPerfil.sitioWeb && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-white"
                        asChild
                      >
                        <a
                          href={selectedPerfil.sitioWeb}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Globe className="w-4 h-4 mr-2" />
                          Sitio Web
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista de listado (por defecto)
  return (
    <div className="directorio-page">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2074&auto=format&fit=crop"
            alt="Directorio CADET"
            className="w-full h-full object-cover"
          />
          {/* Green Overlay */}
          <div className="absolute inset-0 bg-green-900/25" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Encuentra al Administrador Ideal
            </h1>
            <p className="text-xl text-white/95 leading-relaxed mb-8">
              Conecta con profesionales certificados, expertos en gestión empresarial, finanzas y
              recursos humanos, comprometidos con el desarrollo ético de Tarija.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar por nombre, especialidad, idioma, servicio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filtros por Sector y Especialidad */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-8 bg-white border-b"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Explorar por Área de Gestión</h2>
          </div>

          {/* Filtros de Sectores */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-600 mb-3">Sectores:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={selectedSector === 'Todos' ? 'default' : 'outline'}
                onClick={() => setSelectedSector('Todos')}
                className={
                  selectedSector === 'Todos' ? 'bg-emerald-100 hover:bg-emerald/90' : ''
                }
              >
                <Building2 className="w-4 h-4 mr-2" />
                Todos
              </Button>
              {(showAllSectores ? sectores : sectores.slice(0, 5)).map((sector) => (
                <Button
                  size="sm"
                  key={sector.id}
                  variant={selectedSector === sector.nombre ? 'default' : 'outline'}
                  onClick={() => setSelectedSector(sector.nombre)}
                  className={
                    selectedSector === sector.nombre ? 'bg-emerald-100 hover:bg-primary/90' : ''
                  }
                >
                  {sector.nombre}
                </Button>
              ))}
              {sectores.length > 5 && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowAllSectores(!showAllSectores)}
                  className="text-primary hover:text-primary/80 hover:bg-primary/10"
                >
                  {showAllSectores ? (
                    <>
                      Ver menos
                      <ChevronDown className="w-4 h-4 ml-1 rotate-180 transition-transform" />
                    </>
                  ) : (
                    <>
                      + {sectores.length - 5} más
                      <ChevronDown className="w-4 h-4 ml-1 transition-transform" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

          {/* Filtros de Especialidades */}
          <div>
            <p className="text-sm font-medium text-gray-600 mb-3">Especialidades:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={selectedEspecialidad === 'Todas' ? 'default' : 'outline'}
                onClick={() => setSelectedEspecialidad('Todas')}
                className={
                  selectedEspecialidad === 'Todas' ? 'bg-emerald-100 hover:bg-primary/90' : ''
                }
              >
                <Award className="w-4 h-4 mr-2" />
                Todas
              </Button>
              {(showAllEspecialidades ? especialidades : especialidades.slice(0, 5)).map((especialidad) => (
                <Button
                  size="sm"
                  key={especialidad.id}
                  variant={selectedEspecialidad === especialidad.nombre ? 'default' : 'outline'}
                  onClick={() => setSelectedEspecialidad(especialidad.nombre)}
                  className={
                    selectedEspecialidad === especialidad.nombre ? 'bg-emerald-100 hover:bg-primary/90' : ''
                  }
                >
                  {especialidad.nombre}
                </Button>
              ))}
              {especialidades.length > 5 && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowAllEspecialidades(!showAllEspecialidades)}
                  className="text-primary hover:text-primary/80 hover:bg-primary/10"
                >
                  {showAllEspecialidades ? (
                    <>
                      Ver menos
                      <ChevronDown className="w-4 h-4 ml-1 rotate-180 transition-transform" />
                    </>
                  ) : (
                    <>
                      + {especialidades.length - 5} más
                      <ChevronDown className="w-4 h-4 ml-1 transition-transform" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Resultados */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-gray-100"
      >
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
              <p className="text-gray-600 mt-4">Cargando directorio...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">{error}</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <p className="text-gray-600 text-lg">
                  Mostrando <span className="font-bold text-primary">{filteredPerfiles.length}</span>{' '}
                  administradores colegiados
                </p>
              </div>

              {filteredPerfiles.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    No se encontraron profesionales con los criterios seleccionados.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredPerfiles.map((perfil) => (
                    <div
                      key={perfil.id}
                      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-primary/50 hover:-translate-y-2 cursor-pointer group"
                      onClick={() => handleViewProfile(perfil)}
                    >
                      {/* Avatar y Título */}
                      <div className="flex flex-col items-center mb-4">
                        <Avatar className="w-24 h-24 mb-3 border-4 border-primary/20 group-hover:border-primary group-hover:scale-110 transition-all duration-300">
                          <AvatarImage 
                            src={getImageUrl(perfil.fotoPerfilUrl)} 
                            alt={perfil.nombre || perfil.tituloProfesional} 
                          />
                          <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                            {getInitials(perfil)}
                          </AvatarFallback>
                        </Avatar>
                        {perfil.nombre && (
                          <h3 className="text-lg font-bold text-gray-900 text-center mb-1">
                            {perfil.nombre}
                          </h3>
                        )}
                        <p className="text-sm text-primary font-semibold text-center">
                          {perfil.tituloProfesional}
                        </p>
                      </div>

                      {/* Especialidad */}
                      {perfil.especialidades && perfil.especialidades.length > 0 && (
                        <Badge className="w-full justify-center mb-4 bg-primary/10 text-primary border-0 hover:bg-primary hover:text-white transition-all duration-300 uppercase text-xs font-bold">
                          {perfil.especialidades[0].nombre}
                        </Badge>
                      )}

                      {/* Información Básica */}
                      <div className="space-y-2 mb-4">
                        {perfil.ciudad && (
                          <div className="flex items-start text-sm text-gray-600">
                            <MapPin className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                            <span>{perfil.ciudad}{perfil.zona ? ` - ${perfil.zona}` : ''}</span>
                          </div>
                        )}
                        {perfil.anosExperiencia && (
                          <div className="flex items-start text-sm text-gray-600">
                            <Briefcase className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                            <span>{perfil.anosExperiencia} años de experiencia</span>
                          </div>
                        )}
                        {perfil.modalidadTrabajo && (
                          <div className="flex items-start text-sm text-gray-600">
                            <Building2 className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                            <span className="capitalize">{perfil.modalidadTrabajo}</span>
                          </div>
                        )}
                      </div>

                      {/* Sectores */}
                      {perfil.sectores && perfil.sectores.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                            Enfoque por Sector
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {perfil.sectores.slice(0, 3).map((sector) => (
                              <Badge
                                key={sector.id}
                                variant="outline"
                                className="text-xs bg-green-50 border-primary/30"
                              >
                                {sector.nombre}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Botones de Acción */}
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                          onClick={() => handleViewProfile(perfil)}
                        >
                          Ver Perfil
                        </Button>
                        {perfil.permiteContacto && (
                          <Button
                            className="w-full bg-primary hover:bg-primary/90"
                            onClick={() => handleViewProfile(perfil)}
                          >
                            Contactar
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </motion.section>
    </div>
  );
}

export default DirectorioPage;
