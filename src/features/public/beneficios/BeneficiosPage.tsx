import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Search,
  Building2,
  MapPin,
  ArrowLeft,
  Tag,
  Gift,
  Store,
  ExternalLink,
  Percent,
  Eye,
  CheckCircle2,
  ImageIcon,
} from 'lucide-react';
import { catalogoService } from '@/shared/api/catalogoService';
import type { CatalogoResponseDTO } from '@/shared/types/api.types';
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

export function BeneficiosPage() {
  const [empresas, setEmpresas] = useState<CatalogoResponseDTO[]>([]);
  const [filteredEmpresas, setFilteredEmpresas] = useState<CatalogoResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEmpresa, setSelectedEmpresa] = useState<CatalogoResponseDTO | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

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
        const data = await catalogoService.getActive();
        setEmpresas(data);
        setFilteredEmpresas(data);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Error al cargar los datos. Por favor, intenta más tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filtrar empresas cuando cambia la búsqueda
  useEffect(() => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const filtered = empresas.filter(
        (empresa) => {
          const descuentos = parseDescuentos(empresa.descuentos || []).join(' ').toLowerCase();
          return (
            empresa.nombre?.toLowerCase().includes(query) ||
            empresa.descripcion?.toLowerCase().includes(query) ||
            empresa.tipo?.toLowerCase().includes(query) ||
            empresa.direccion?.toLowerCase().includes(query) ||
            empresa.nit?.toLowerCase().includes(query) ||
            descuentos.includes(query)
          );
        }
      );
      setFilteredEmpresas(filtered);
    } else {
      setFilteredEmpresas(empresas);
    }
  }, [searchQuery, empresas]);

  const getInitials = (nombre: string) => {
    const palabras = nombre.split(' ');
    if (palabras.length >= 2) {
      return `${palabras[0].charAt(0)}${palabras[1].charAt(0)}`.toUpperCase();
    }
    return nombre.substring(0, 2).toUpperCase();
  };

  const handleViewBeneficios = (empresa: CatalogoResponseDTO) => {
    setSelectedEmpresa(empresa);
    window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
    setSelectedEmpresa(null);
  };

  // Parsear descuentos (viene como array de strings con formato especial)
  const parseDescuentos = (descuentos: string[]): string[] => {
    if (!descuentos || descuentos.length === 0) return [];
    
    // Los descuentos vienen como: ["[\"20$ en alitas\"", "\"10% en comida\"]"]
    const allDescuentos: string[] = [];
    descuentos.forEach((item) => {
      // Limpiar el string y extraer los descuentos
      const cleaned = item.replace(/[\[\]"]/g, '');
      if (cleaned) {
        allDescuentos.push(cleaned);
      }
    });
    return allDescuentos.filter(d => d.trim().length > 0);
  };

  // Si hay una empresa seleccionada, mostrar vista de beneficios completa
  if (selectedEmpresa) {
    const descuentos = parseDescuentos(selectedEmpresa.descuentos || []);

    return (
      <div className="beneficios-detail-view bg-gray-50/50 min-h-screen pb-20">
        
        {/* Banner Hero Immersive */}
        <div className="relative w-full h-[350px] md:h-[450px]">
            {/* Background Image con Overlay */}
            <div className="absolute inset-0">
                {selectedEmpresa.imagenesUrls && selectedEmpresa.imagenesUrls.length > 0 ? (
                    <img
                        src={getImageUrl(selectedEmpresa.imagenesUrls[0])}
                        alt={selectedEmpresa.nombre}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900" />
                )}
                {/* Gradiente oscuro para legibilidad */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            </div>

            {/* Navbar Flotante sobre el banner */}
            <div className="absolute top-0 left-0 w-full p-6 z-20">
                <Button
                    onClick={handleBackToList}
                    className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white border-0 rounded-full pl-3 pr-5"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Volver al catálogo
                </Button>
            </div>

            {/* Info Principal sobre el banner */}
            <div className="absolute bottom-0 left-0 w-full container mx-auto px-4 pb-10 z-10">
                <div className="flex flex-col md:flex-row items-end gap-6">
                    {/* Logo Flotante */}
                    <div className="relative -mb-16 md:mb-0 shrink-0">
                        <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-white shadow-2xl rounded-2xl bg-white">
                            <AvatarImage 
                                src={getImageUrl(selectedEmpresa.logoUrl)} 
                                className="object-contain p-2"
                            />
                            <AvatarFallback className="bg-slate-100 text-slate-600 text-3xl font-bold rounded-2xl">
                                {getInitials(selectedEmpresa.nombre)}
                            </AvatarFallback>
                        </Avatar>
                    </div>

                    {/* Textos */}
                    <div className="flex-1 text-white mb-4 md:mb-2">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                            {selectedEmpresa.tipo && (
                                <Badge className="bg-primary hover:bg-primary text-white border-none px-3 py-1 text-sm">
                                    {selectedEmpresa.tipo}
                                </Badge>
                            )}
                            <Badge variant="outline" className="text-white border-white/40 bg-white/10 backdrop-blur-sm">
                                Socio Verificado
                            </Badge>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 shadow-sm">
                            {selectedEmpresa.nombre}
                        </h1>
                        {selectedEmpresa.direccion && (
                            <div className="flex items-center text-white/80 text-sm md:text-base">
                                <MapPin className="w-4 h-4 mr-2" />
                                {selectedEmpresa.direccion}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

        {/* Contenido Principal */}
        <div className="container mx-auto px-4 mt-20 md:mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Columna Izquierda: Beneficios */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Sección de Descripción */}
              {selectedEmpresa.descripcion && (
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                          <Building2 className="w-5 h-5 mr-2 text-primary" />
                          Sobre la empresa
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                          {selectedEmpresa.descripcion}
                      </p>
                  </div>
              )}

              {/* Sección de Descuentos (Estilo Cupón) */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Gift className="w-6 h-6 mr-3 text-primary" />
                  Beneficios Disponibles
                </h2>

                {descuentos.length > 0 ? (
                  <div className="grid gap-4">
                    {descuentos.map((descuento, index) => (
                      <div
                        key={index}
                        className="group relative bg-white rounded-2xl p-0 shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all hover:border-primary/30"
                      >
                        {/* Decoración lateral */}
                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-primary to-primary/60" />
                        
                        <div className="flex flex-col md:flex-row items-center p-6 pl-8 gap-6">
                            <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center shrink-0 border border-green-100 group-hover:scale-110 transition-transform">
                                <Percent className="w-7 h-7 text-green-600" />
                            </div>
                            
                            <div className="flex-1 text-center md:text-left">
                                <p className="text-xl font-bold text-gray-800 mb-1">
                                    {descuento}
                                </p>
                                <p className="text-sm text-gray-500 flex items-center justify-center md:justify-start gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                                    Válido presentando credencial digital
                                </p>
                            </div>
                            
                            {/* Botón Canjear eliminado según solicitud */}
                        </div>
                        
                        {/* Círculos decorativos efecto "Ticket" */}
                        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full" />
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300">
                    <Tag className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-gray-500">No hay descuentos publicados en este momento.</p>
                  </div>
                )}
              </div>

              {/* Galería de Imágenes */}
              {selectedEmpresa.imagenesUrls && selectedEmpresa.imagenesUrls.length > 1 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-primary" />
                    Galería de fotos
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedEmpresa.imagenesUrls.map((imagen, index) => (
                      <div
                        key={index}
                        className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group cursor-zoom-in"
                      >
                        <img
                          src={getImageUrl(imagen)}
                          alt={`Galería ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Columna Derecha: Sidebar Sticky */}
            <div className="lg:col-span-1">
                <div className="sticky top-6 space-y-6">
                    
                    {/* Tarjeta de Información */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="bg-gray-50 p-4 border-b border-gray-100">
                            <h3 className="font-semibold text-gray-900">Detalles de Contacto</h3>
                        </div>
                        <div className="p-6 space-y-5">
                            {selectedEmpresa.nit && (
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">NIT</p>
                                    <p className="font-mono text-gray-700 bg-gray-50 inline-block px-2 py-1 rounded border">
                                        {selectedEmpresa.nit}
                                    </p>
                                </div>
                            )}
                            
                            {selectedEmpresa.direccion && (
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Ubicación</p>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {selectedEmpresa.direccion}
                                    </p>
                                </div>
                            )}

                            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Visitar Sitio Web
                            </Button>
                        </div>
                    </div>

                    {/* Pasos para canjear - CAMBIADO ESTILO: Tarjeta Blanca con Texto Oscuro */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-primary/5 rounded-full blur-xl" />
                        
                        <h3 className="font-bold text-lg mb-4 relative z-10 text-gray-900">¿Cómo usar?</h3>
                        <ul className="space-y-4 relative z-10">
                            <li className="flex gap-3">
                                <span className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold shrink-0">1</span>
                                <p className="text-sm text-gray-600 leading-tight">Visita el establecimiento físico.</p>
                            </li>
                            <li className="flex gap-3">
                                <span className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold shrink-0">2</span>
                                <p className="text-sm text-gray-600 leading-tight">Muestra tu credencial digital desde la App.</p>
                            </li>
                            <li className="flex gap-3">
                                <span className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold shrink-0">3</span>
                                <p className="text-sm text-gray-600 leading-tight">¡Recibe tu descuento al instante!</p>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Vista de listado (por defecto)
  return (
    <div className="beneficios-page">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop"
            alt="Club de Beneficios"
            className="w-full h-full object-cover"
          />
          {/* Green Overlay */}
          <div className="absolute inset-0 bg-green-900/25" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
              <Store className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Empresas Asociadas
            </h1>
            <p className="text-xl text-white/95 leading-relaxed mb-8">
              Disfruta de descuentos y ventajas exclusivas en comercios afiliados presentando tu
              credencial digital de socio activo CADET.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar empresas o categorías..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resultados */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
              <p className="text-gray-600 mt-4">Cargando empresas asociadas...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">{error}</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <p className="text-gray-600 text-lg">
                  Mostrando{' '}
                  <span className="font-bold text-primary">{filteredEmpresas.length}</span> beneficios
                  disponibles
                </p>
              </div>

              {filteredEmpresas.length === 0 ? (
                <div className="text-center py-12">
                  <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    No se encontraron empresas con los criterios seleccionados.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredEmpresas.map((empresa) => {
                    const descuentos = parseDescuentos(empresa.descuentos || []);
                    return (
                      <div
                        key={empresa.id}
                        onClick={() => handleViewBeneficios(empresa)}
                        className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-primary/50 hover:-translate-y-2 cursor-pointer group"
                      >
                        {/* Imagen de fondo */}
                        {empresa.imagenesUrls && empresa.imagenesUrls.length > 0 && (
                          <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/10 to-green-50">
                            <img
                              src={getImageUrl(empresa.imagenesUrls[0])}
                              alt={empresa.nombre}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent group-hover:from-black/20 transition-all duration-300" />
                            {descuentos.length > 0 && (
                              <Badge className="absolute top-3 right-3 bg-primary text-white shadow-lg animate-in fade-in slide-in-from-right-4 duration-500">
                                {descuentos.length} {descuentos.length === 1 ? 'Beneficio' : 'Beneficios'}
                              </Badge>
                            )}
                          </div>
                        )}

                        {/* Contenido */}
                        <div className="p-6">
                          {/* Logo y Nombre */}
                          <div className="flex items-center gap-3 mb-4">
                            <Avatar className="w-16 h-16 border-2 border-primary/20 rounded-lg group-hover:border-primary group-hover:scale-110 transition-all duration-300">
                              <AvatarImage 
                                src={getImageUrl(empresa.logoUrl)} 
                                className="object-contain p-1"
                              />
                              <AvatarFallback className="bg-primary/10 text-primary font-bold rounded-lg">
                                {getInitials(empresa.nombre)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-bold text-gray-900 truncate">
                                {empresa.nombre}
                              </h3>
                              {empresa.tipo && (
                                <p className="text-sm text-gray-600 capitalize">{empresa.tipo}</p>
                              )}
                            </div>
                          </div>

                          {/* Descripción */}
                          {empresa.descripcion && (
                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                              {empresa.descripcion}
                            </p>
                          )}

                          {/* Dirección */}
                          {empresa.direccion && (
                            <div className="flex items-start text-sm text-gray-600 mb-4">
                              <MapPin className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                              <span className="line-clamp-1">{empresa.direccion}</span>
                            </div>
                          )}

                          {/* Preview de descuentos */}
                          {descuentos.length > 0 && (
                            <div className="mb-4">
                              <div className="bg-green-50 rounded-lg p-3 border border-primary/20">
                                <p className="text-sm text-gray-700 line-clamp-2">
                                  <Percent className="w-4 h-4 inline mr-1 text-primary" />
                                  {descuentos[0]}
                                </p>
                                {descuentos.length > 1 && (
                                  <p className="text-xs text-primary mt-1 font-semibold">
                                    +{descuentos.length - 1} beneficio{descuentos.length > 2 ? 's' : ''} más
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Botón Ver Detalles */}
                          <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-emerald-800 hover:text-white  transition-colors"
                            onClick={() => handleViewBeneficios(empresa)}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Ver Detalles
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </motion.section>
    </div>
  );
}

export default BeneficiosPage;