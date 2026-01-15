import { useState, useEffect } from 'react';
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
} from 'lucide-react';
import { catalogoService } from '@/shared/api/catalogoService';
import type { CatalogoResponseDTO } from '@/shared/types/api.types';
import env from '@/config/env';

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
        const data = await catalogoService.getAll();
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
      <div className="beneficios-detail-view bg-white min-h-screen">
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

        {/* Banner / Imágenes */}
        {selectedEmpresa.imagenesUrls && selectedEmpresa.imagenesUrls.length > 0 && (
          <div className="relative h-64 md:h-80 w-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
            <img
              src={getImageUrl(selectedEmpresa.imagenesUrls[0])}
              alt={selectedEmpresa.nombre}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        )}

        {/* Contenido Principal */}
        <div className="container mx-auto px-4 pb-16">
          {/* Header con Logo y Info */}
          <div className="relative -mt-20 md:-mt-24 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <Avatar className="w-32 h-32 border-4 border-white shadow-lg rounded-xl">
                  <AvatarImage 
                    src={getImageUrl(selectedEmpresa.logoUrl)} 
                    className="object-contain p-2"
                  />
                  <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold rounded-xl">
                    {getInitials(selectedEmpresa.nombre)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {selectedEmpresa.nombre}
                  </h1>
                  {selectedEmpresa.tipo && (
                    <Badge className="bg-primary text-white mb-3 capitalize">
                      {selectedEmpresa.tipo}
                    </Badge>
                  )}
                  {selectedEmpresa.descripcion && (
                    <p className="text-gray-600 mb-3">{selectedEmpresa.descripcion}</p>
                  )}
                  {selectedEmpresa.direccion && (
                    <div className="flex items-start text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 mt-0.5 text-primary" />
                      <span>{selectedEmpresa.direccion}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Grid de Contenido */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Columna Principal - Beneficios */}
            <div className="lg:col-span-2 space-y-6">
              {/* Descuentos y Beneficios */}
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Gift className="w-6 h-6 mr-3 text-primary" />
                  Beneficios Exclusivos para Socios CADET
                </h2>

                {descuentos.length > 0 ? (
                  <div className="space-y-4">
                    {descuentos.map((descuento, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-r from-primary/5 to-green-50 rounded-lg p-5 border-l-4 border-primary hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <Percent className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-lg font-semibold text-gray-900 leading-relaxed">
                              {descuento}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Tag className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p>No hay descuentos registrados actualmente.</p>
                  </div>
                )}

                {/* Nota importante */}
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>Nota:</strong> Presenta tu carnet de socio CADET vigente para acceder a
                    estos beneficios exclusivos.
                  </p>
                </div>
              </div>

              {/* Galería de Imágenes */}
              {selectedEmpresa.imagenesUrls && selectedEmpresa.imagenesUrls.length > 1 && (
                <div className="bg-white rounded-xl p-6 shadow-md border">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Galería</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedEmpresa.imagenesUrls.map((imagen, index) => (
                      <div
                        key={index}
                        className="relative h-40 rounded-lg overflow-hidden bg-gray-100 group"
                      >
                        <img
                          src={getImageUrl(imagen)}
                          alt={`${selectedEmpresa.nombre} - Imagen ${index + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Info de la Empresa */}
              <div className="bg-white rounded-xl p-6 shadow-md border">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">
                  Información
                </h3>
                <div className="space-y-3">
                  {selectedEmpresa.nit && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">NIT</p>
                      <p className="text-gray-900 font-medium">{selectedEmpresa.nit}</p>
                    </div>
                  )}
                  {selectedEmpresa.tipo && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">Categoría</p>
                      <Badge variant="outline" className="capitalize">
                        {selectedEmpresa.tipo}
                      </Badge>
                    </div>
                  )}
                  {selectedEmpresa.direccion && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">Dirección</p>
                      <p className="text-gray-700 text-sm">{selectedEmpresa.direccion}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* CTA - Usar Beneficio */}
              <div className="bg-primary/5 rounded-xl p-6 shadow-md border border-primary/30">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">
                  ¿Cómo usar los beneficios?
                </h3>
                <ol className="space-y-3 text-sm text-gray-700 mb-4">
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold mr-2 flex-shrink-0">
                      1
                    </span>
                    <span>Visita el establecimiento</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold mr-2 flex-shrink-0">
                      2
                    </span>
                    <span>Presenta tu carnet de socio CADET</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold mr-2 flex-shrink-0">
                      3
                    </span>
                    <span>Disfruta de tu descuento exclusivo</span>
                  </li>
                </ol>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Contactar Empresa
                </Button>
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
      <section className="py-16 bg-gray-50">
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
                        className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200"
                      >
                        {/* Imagen de fondo */}
                        {empresa.imagenesUrls && empresa.imagenesUrls.length > 0 && (
                          <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/10 to-green-50">
                            <img
                              src={getImageUrl(empresa.imagenesUrls[0])}
                              alt={empresa.nombre}
                              className="w-full h-full object-cover"
                            />
                            {descuentos.length > 0 && (
                              <Badge className="absolute top-3 right-3 bg-primary text-white">
                                {descuentos.length} {descuentos.length === 1 ? 'Beneficio' : 'Beneficios'}
                              </Badge>
                            )}
                          </div>
                        )}

                        {/* Contenido */}
                        <div className="p-6">
                          {/* Logo y Nombre */}
                          <div className="flex items-center gap-3 mb-4">
                            <Avatar className="w-16 h-16 border-2 border-primary/20 rounded-lg">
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

                          {/* Botón */}
                          <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                            onClick={() => handleViewBeneficios(empresa)}
                          >
                            <Gift className="w-4 h-4 mr-2" />
                            Ver Cupón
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
      </section>
    </div>
  );
}

export default BeneficiosPage;
