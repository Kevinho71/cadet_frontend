import { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useNavigate } from 'react-router-dom';
import ROUTES from '@/shared/constants/routes';
import { catalogoService } from '@/shared/api/catalogoService';
import { perfilService } from '@/shared/api/perfilService';
import { socioService } from '@/shared/api/socioService';
import { authService } from '@/shared/api';
import type { CatalogoResponseDTO, PerfilSocioResponseDTO } from '@/shared/types/api.types';
import type { SocioResponseDTO } from '@/shared/api/socioService';
import env from '@/config/env';
import { 
  User, 
  CreditCard, 
  Gift, 
  LogOut,
  Bell,
  MapPin,
  DollarSign,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  Edit,
  Briefcase,
  Award,
  Globe,
  Phone,
  Mail,
  Linkedin,
  Facebook,
  Instagram,
  MessageCircle,
  Building2,
  ChevronRight,
  Download,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

// Mock data para pagos
const mockPagos = [
  { id: 1, fecha: '2026-01-15', monto: 150, concepto: 'Cuota Mensual - Enero 2026', estado: 'Pagado', metodo: 'Transferencia' },
  { id: 2, fecha: '2025-12-15', monto: 150, concepto: 'Cuota Mensual - Diciembre 2025', estado: 'Pagado', metodo: 'Efectivo' },
  { id: 3, fecha: '2025-11-15', monto: 150, concepto: 'Cuota Mensual - Noviembre 2025', estado: 'Pagado', metodo: 'Transferencia' },
  { id: 4, fecha: '2025-10-15', monto: 150, concepto: 'Cuota Mensual - Octubre 2025', estado: 'Pagado', metodo: 'QR' },
  { id: 5, fecha: '2026-02-15', monto: 150, concepto: 'Cuota Mensual - Febrero 2026', estado: 'Pendiente', metodo: '-' },
];

export function SocioDashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail') || '';
  
  const [empresasAsociadas, setEmpresasAsociadas] = useState<CatalogoResponseDTO[]>([]);
  const [perfilData, setPerfilData] = useState<PerfilSocioResponseDTO | null>(null);
  const [socioData, setSocioData] = useState<SocioResponseDTO | null>(null);
  const [loadingEmpresas, setLoadingEmpresas] = useState(true);
  const [loadingPerfil, setLoadingPerfil] = useState(true);
  const [loadingSocio, setLoadingSocio] = useState(true);

  useEffect(() => {
    loadEmpresasAsociadas();
    loadPerfilData();
    loadSocioData();
  }, []);

  const loadEmpresasAsociadas = async () => {
    try {
      setLoadingEmpresas(true);
      const empresas = await catalogoService.getActive();
      setEmpresasAsociadas(empresas.slice(0, 6));
    } catch (error) {
      console.error('Error al cargar empresas:', error);
    } finally {
      setLoadingEmpresas(false);
    }
  };

  const loadPerfilData = async () => {
    try {
      setLoadingPerfil(true);
      const token = localStorage.getItem('authToken');
      if (token) {
        const decodedToken = authService.decodeJWT(token);
        const socioId = decodedToken?.socioId;
        if (socioId) {
          const data = await perfilService.getBySocioId(socioId);
          setPerfilData(data);
        }
      }
    } catch (error) {
      console.error('Error al cargar perfil:', error);
    } finally {
      setLoadingPerfil(false);
    }
  };

  const loadSocioData = async () => {
    try {
      setLoadingSocio(true);
      const token = localStorage.getItem('authToken');
      if (token) {
        const decodedToken = authService.decodeJWT(token);
        const socioId = decodedToken?.socioId;
        if (socioId) {
          const data = await socioService.getById(socioId);
          setSocioData(data);
        }
      }
    } catch (error) {
      console.error('Error al cargar datos del socio:', error);
    } finally {
      setLoadingSocio(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const getImageUrl = (url: string | null | undefined) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${env.API_BASE_URL}${url}`;
  };

  const getInitials = (nombre: string) => {
    if (!nombre) return 'NA';
    const palabras = nombre.split(' ');
    if (palabras.length >= 2) {
      return `${palabras[0].charAt(0)}${palabras[1].charAt(0)}`.toUpperCase();
    }
    return nombre.substring(0, 2).toUpperCase();
  };

  const getInitialsFromPerfil = (perfil: PerfilSocioResponseDTO) => {
    if (perfil.nombre) {
      return getInitials(perfil.nombre);
    }
    const titulo = perfil.tituloProfesional || '';
    const palabras = titulo.split(' ');
    if (palabras.length >= 2) {
      return `${palabras[0].charAt(0)}${palabras[1].charAt(0)}`.toUpperCase();
    }
    return titulo.substring(0, 2).toUpperCase();
  };

  const parseDescuentos = (descuentos: string[]): string[] => {
    if (!descuentos || descuentos.length === 0) return [];
    return descuentos.map(d => {
      try {
        const parsed = JSON.parse(d);
        return parsed.descripcion || d;
      } catch {
        return d;
      }
    });
  };

  const handleRenewQR = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (token && socioData) {
        const decodedToken = authService.decodeJWT(token);
        const socioId = decodedToken?.socioId;
        if (socioId) {
          const updatedSocio = await socioService.renewQR(socioId);
          setSocioData(updatedSocio);
          alert('QR renovado exitosamente');
        }
      }
    } catch (error) {
      console.error('Error al renovar QR:', error);
      alert('Error al renovar el código QR');
    }
  };

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'No disponible';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-BO', { year: 'numeric', month: '2-digit', day: '2-digit' });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Header Estilo Enterprise */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-lg font-mono">C</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-sm font-bold text-slate-900 leading-none">CADET</h1>
                <span className="text-xs text-slate-500 font-medium">Oficina Virtual</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-500 hover:text-slate-800 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
              
              <div className="h-8 w-px bg-slate-200 hidden sm:block" />

              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">Socio Activo</p>
                <p className="text-xs text-slate-500">{userEmail}</p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="text-slate-600 hover:text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Hola, Socio
          </h2>
          <p className="text-slate-500 mt-1">
            Bienvenido a tu panel de gestión y beneficios exclusivos.
          </p>
        </div>

        {/* Tabs Enterprise Style */}
        <Tabs defaultValue="perfil" className="w-full space-y-8">
          <div className="border-b border-slate-200">
            <TabsList className="flex w-full justify-start h-auto p-0 bg-transparent gap-6 overflow-x-auto">
              {['perfil', 'beneficios', 'pagos', 'credencial'].map((tab) => (
                <TabsTrigger 
                  key={tab}
                  value={tab}
                  className="rounded-none border-b-2 border-transparent px-4 py-3 text-slate-500 hover:text-slate-700 data-[state=active]:border-slate-900 data-[state=active]:text-slate-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent transition-all font-medium capitalize"
                >
                  {tab === 'perfil' && <User className="w-4 h-4 mr-2" />}
                  {tab === 'beneficios' && <Gift className="w-4 h-4 mr-2" />}
                  {tab === 'pagos' && <DollarSign className="w-4 h-4 mr-2" />}
                  {tab === 'credencial' && <CreditCard className="w-4 h-4 mr-2" />}
                  {tab === 'perfil' ? 'Mi Perfil' : tab === 'beneficios' ? 'Beneficios' : tab === 'credencial' ? 'Credencial Digital' : 'Historial Pagos'}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* =================================================================================
             TAB: MI PERFIL (Mantenido visualmente igual a la landing, solo contenedor limpio)
             ================================================================================= */}
          <TabsContent value="perfil" className="mt-0 animate-in fade-in-50 duration-300">
            {loadingPerfil ? (
              <Card className="border-slate-200 shadow-sm">
                <CardContent className="py-12 flex flex-col items-center justify-center text-slate-500">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mb-4" />
                  <p>Cargando información del perfil...</p>
                </CardContent>
              </Card>
            ) : !perfilData ? (
              <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50 shadow-none">
                <CardContent className="py-16 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <User className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">Perfil profesional no configurado</h3>
                  <p className="text-slate-500 max-w-md mt-2 mb-6">
                    Completa tu información profesional para aparecer en el directorio público y conectar con otros miembros.
                  </p>
                  <Button onClick={() => navigate(ROUTES.VIRTUAL_OFFICE_PERFIL)} className="bg-slate-900 hover:bg-slate-800">
                    <Edit className="w-4 h-4 mr-2" />
                    Configurar Perfil
                  </Button>
                </CardContent>
              </Card>
            ) : (
              // Estructura interna conservada como en la Landing, solo wrapper limpio
              <div className="space-y-6">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
                  {/* Banner */}
                  {perfilData.fotoBannerUrl && (
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <img src={getImageUrl(perfilData.fotoBannerUrl)} alt="Banner" className="w-full h-full object-cover" />
                    </div>
                  )}
                  
                  <div className="relative px-6 pb-6">
                    <div className="flex items-start justify-between">
                      <div className={`flex items-start gap-6 ${perfilData.fotoBannerUrl ? '-mt-16' : 'pt-6'}`}>
                        <Avatar className="w-32 h-32 border-4 border-white shadow-md bg-white">
                          <AvatarImage src={getImageUrl(perfilData.fotoPerfilUrl)} className="object-cover" />
                          <AvatarFallback className="bg-slate-100 text-slate-500 text-3xl font-bold">
                            {getInitialsFromPerfil(perfilData)}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="pt-16 md:pt-20 lg:pt-4">
                          {perfilData.nombre && (
                            <h1 className="text-2xl font-bold text-gray-900 mb-1">{perfilData.nombre}</h1>
                          )}
                          <p className="text-lg text-primary font-semibold mb-2">{perfilData.tituloProfesional}</p>
                          
                          {perfilData.especialidades && perfilData.especialidades.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {perfilData.especialidades.slice(0, 3).map((esp) => (
                                <Badge key={esp.id} className="bg-primary hover:bg-primary/90 text-white font-normal">
                                  {esp.nombre}
                                </Badge>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            {perfilData.ciudad && (
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1.5 text-primary" />
                                {perfilData.ciudad} {perfilData.zona && `• ${perfilData.zona}`}
                              </div>
                            )}
                            {perfilData.anosExperiencia !== undefined && (
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1.5 text-primary" />
                                {perfilData.anosExperiencia} años exp.
                              </div>
                            )}
                            {perfilData.modalidadTrabajo && (
                              <div className="flex items-center capitalize">
                                <Building2 className="w-4 h-4 mr-1.5 text-primary" />
                                {perfilData.modalidadTrabajo}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <Button onClick={() => navigate(ROUTES.VIRTUAL_OFFICE_PERFIL)} variant="outline" className="mt-6 md:mt-20 lg:mt-6 border-slate-300 text-slate-700">
                        <Edit className="w-4 h-4 mr-2" /> Editar
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Grid Content - Same layout as landing */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    {perfilData.resumenProfesional && (
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                          <Briefcase className="w-5 h-5 mr-2 text-primary" /> Perfil Profesional
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-sm">{perfilData.resumenProfesional}</p>
                      </div>
                    )}

                    {perfilData.especialidades && perfilData.especialidades.length > 0 && (
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                          <Award className="w-5 h-5 mr-2 text-primary" /> Áreas de Expertise
                        </h2>
                        <div className="flex flex-wrap gap-2">
                          {perfilData.especialidades.map((esp) => (
                            <Badge key={esp.id} variant="secondary" className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 font-normal">
                              {esp.nombre}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {perfilData.servicios && perfilData.servicios.length > 0 && (
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                          <Briefcase className="w-5 h-5 mr-2 text-primary" /> Servicios
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {perfilData.servicios.map((servicio) => (
                            <div key={servicio.id} className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                              <p className="font-semibold text-gray-900 mb-1 text-sm">{servicio.nombre}</p>
                              {servicio.descripcion && <p className="text-xs text-gray-600 mb-2">{servicio.descripcion}</p>}
                              {servicio.categoria && <Badge variant="outline" className="text-[10px] h-5 bg-white">{servicio.categoria}</Badge>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {perfilData.idiomas && perfilData.idiomas.length > 0 && (
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                          <Globe className="w-5 h-5 mr-2 text-primary" /> Idiomas
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                          {perfilData.idiomas.map((idioma, idx) => (
                            <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                              <span className="font-medium text-gray-900 text-sm">{idioma.idioma.nombre}</span>
                              <Badge variant="outline" className="bg-white text-xs">{idioma.nivel}</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    {perfilData.sectores && perfilData.sectores.length > 0 && (
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <h3 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Sectores</h3>
                        <div className="space-y-2">
                          {perfilData.sectores.map((sector) => (
                            <div key={sector.id} className="px-3 py-2 bg-slate-50 rounded-lg border border-slate-100 text-sm text-gray-700">
                              {sector.nombre}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                      <h3 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Contacto</h3>
                      <div className="space-y-3">
                        {perfilData.telefono && (
                          <div className="flex items-center gap-3 p-2 text-sm text-gray-700">
                            <Phone className="w-4 h-4 text-primary" /> {perfilData.telefono}
                          </div>
                        )}
                        {perfilData.email && (
                          <div className="flex items-center gap-3 p-2 text-sm text-gray-700">
                            <Mail className="w-4 h-4 text-primary" /> <span className="truncate">{perfilData.email}</span>
                          </div>
                        )}
                        {perfilData.whatsapp && (
                          <div className="flex items-center gap-3 p-2 text-sm text-gray-700">
                            <MessageCircle className="w-4 h-4 text-primary" /> {perfilData.whatsapp}
                          </div>
                        )}
                        <Separator className="my-2" />
                        <div className="flex gap-2 justify-center pt-2">
                          {perfilData.linkedinUrl && <a href={perfilData.linkedinUrl} target="_blank" className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 text-primary"><Linkedin className="w-4 h-4" /></a>}
                          {perfilData.facebookUrl && <a href={perfilData.facebookUrl} target="_blank" className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 text-primary"><Facebook className="w-4 h-4" /></a>}
                          {perfilData.instagramUrl && <a href={perfilData.instagramUrl} target="_blank" className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 text-primary"><Instagram className="w-4 h-4" /></a>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Tab: Mis Beneficios */}
          <TabsContent value="beneficios" className="mt-0 animate-in fade-in-50 duration-300">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Alianzas Comerciales</h3>
                <p className="text-slate-500 text-sm">Descuentos exclusivos vigentes</p>
              </div>
            </div>

            {loadingEmpresas ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900" />
              </div>
            ) : empresasAsociadas.length === 0 ? (
              <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50 shadow-none py-12 text-center text-slate-500">
                <Gift className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No hay beneficios disponibles por el momento.</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {empresasAsociadas.map((empresa) => (
                  <Card key={empresa.id} className="overflow-hidden hover:shadow-md transition-shadow duration-300 border-slate-200 group">
                    <div className="relative h-32 bg-slate-100 overflow-hidden">
                      {empresa.imagenesUrls?.[0] ? (
                        <img 
                          src={getImageUrl(empresa.imagenesUrls[0])} 
                          alt={empresa.nombre}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-400">
                          <Building2 className="w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                        <Avatar className="w-12 h-12 border-2 border-white shadow-sm bg-white">
                          <AvatarImage src={getImageUrl(empresa.logoUrl)} className="object-contain p-1" />
                          <AvatarFallback className="text-slate-600 font-bold">{getInitials(empresa.nombre)}</AvatarFallback>
                        </Avatar>
                        <div className="text-white">
                          <h4 className="font-bold text-sm truncate">{empresa.nombre}</h4>
                          <span className="text-xs opacity-90">{empresa.tipo}</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4 pt-3">
                      <div className="min-h-[3rem] mb-3">
                        <p className="text-xs text-slate-500 line-clamp-2">{empresa.descripcion || "Sin descripción disponible."}</p>
                      </div>
                      <div className="space-y-2">
                        {parseDescuentos(empresa.descuentos || []).slice(0, 2).map((desc, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1.5 rounded border border-emerald-100">
                            <Gift className="w-3 h-3" /> {desc}
                          </div>
                        ))}
                      </div>
                      <Button variant="ghost" className="w-full mt-4 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 h-8">
                        Ver Detalles <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Tab: Pagos */}
          <TabsContent value="pagos" className="mt-0 animate-in fade-in-50 duration-300">
            <div className="grid gap-6">
              {/* Resumen Card */}
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="md:col-span-2 border-slate-200 shadow-sm bg-slate-900 text-white">
                  <CardContent className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <p className="text-slate-300 text-sm font-medium mb-1">Próximo Vencimiento</p>
                      <h3 className="text-2xl font-bold">15 de Febrero, 2026</h3>
                      <p className="text-slate-400 text-sm mt-1">Cuota Mensual Estándar</p>
                    </div>
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-700">
                      <Clock className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-medium text-yellow-400">Pendiente de pago</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-slate-200 shadow-sm">
                  <CardContent className="p-6 flex flex-col justify-center h-full items-center text-center">
                    <p className="text-slate-500 text-sm font-medium">Monto a Pagar</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">Bs. 150.00</h3>
                    <Button className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                      Pagar con QR
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Tabla Historial */}
              <Card className="border-slate-200 shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-bold text-slate-800">Historial de Transacciones</CardTitle>
                      <CardDescription className="text-xs mt-1">Registro de pagos realizados y pendientes</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      <Download className="w-3 h-3 mr-2" /> Exportar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[120px] bg-slate-50 text-slate-600 text-xs font-bold uppercase">Fecha</TableHead>
                        <TableHead className="bg-slate-50 text-slate-600 text-xs font-bold uppercase">Concepto</TableHead>
                        <TableHead className="bg-slate-50 text-slate-600 text-xs font-bold uppercase">Método</TableHead>
                        <TableHead className="bg-slate-50 text-slate-600 text-xs font-bold uppercase text-right">Monto</TableHead>
                        <TableHead className="w-[140px] bg-slate-50 text-slate-600 text-xs font-bold uppercase text-center">Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockPagos.map((pago) => (
                        <TableRow key={pago.id} className="hover:bg-slate-50/50">
                          <TableCell className="font-medium text-sm text-slate-700">{pago.fecha}</TableCell>
                          <TableCell className="text-sm text-slate-600">{pago.concepto}</TableCell>
                          <TableCell className="text-sm text-slate-500">{pago.metodo}</TableCell>
                          <TableCell className="text-sm font-bold text-slate-900 text-right">Bs. {pago.monto}</TableCell>
                          <TableCell className="text-center">
                            {pago.estado === 'Pagado' ? (
                              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] font-medium px-2 py-0.5">
                                <CheckCircle2 className="w-3 h-3 mr-1" /> Pagado
                              </Badge>
                            ) : pago.estado === 'Pendiente' ? (
                              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 text-[10px] font-medium px-2 py-0.5">
                                <Clock className="w-3 h-3 mr-1" /> Pendiente
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 text-[10px] font-medium px-2 py-0.5">
                                <AlertCircle className="w-3 h-3 mr-1" /> Vencido
                              </Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Credencial */}
          <TabsContent value="credencial" className="mt-0 animate-in fade-in-50 duration-300">
            {loadingSocio ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900" />
              </div>
            ) : !socioData ? (
              <Card className="border-dashed border-2 border-slate-200 py-16 text-center shadow-none">
                <CreditCard className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Credencial no disponible</p>
              </Card>
            ) : (
              <div className="flex flex-col items-center justify-center py-8">
                {/* ID Card Physical Look */}
                <div className="relative w-full max-w-[380px] bg-white rounded-2xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100 transform transition-transform hover:scale-[1.01] duration-300">
                  {/* Card Header Background */}
                  <div className="h-28 bg-slate-900 relative">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
                    <div className="relative z-10 p-5 flex justify-between items-start text-white">
                      <div>
                        <h2 className="font-bold text-lg tracking-wider">CADET</h2>
                        <p className="text-[10px] opacity-70 uppercase tracking-widest">Socio Colegiado</p>
                      </div>
                      <ShieldCheck className="w-6 h-6 opacity-80" />
                    </div>
                  </div>

                  {/* Profile Photo - Floating overlap */}
                  <div className="relative px-6 -mt-12 flex justify-center">
                    <div className="w-24 h-24 rounded-xl border-4 border-white shadow-lg bg-slate-100 overflow-hidden">
                      {socioData.logoUrl ? (
                        <img src={getImageUrl(socioData.logoUrl)} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300"><User className="w-10 h-10" /></div>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-6 pt-4 pb-8 text-center">
                    <h3 className="text-xl font-bold text-slate-900">{socioData.personaNombre}</h3>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mt-1">{socioData.profesion || 'Administrador de Empresas'}</p>
                    
                    <div className="mt-6 flex justify-center gap-8 border-t border-b border-slate-100 py-4">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Matrícula</p>
                        <p className="text-sm font-mono font-semibold text-slate-800 mt-0.5">{socioData.matricula}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Válido Hasta</p>
                        <p className="text-sm font-mono font-semibold text-slate-800 mt-0.5">{formatDate(socioData.fechaexpiracion)}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-center">
                      <div className="p-2 bg-white border border-slate-100 rounded-lg shadow-inner">
                        {socioData.qrUrl ? (
                          <img src={getImageUrl(socioData.qrUrl)} alt="QR" className="w-28 h-28 object-contain mix-blend-multiply" />
                        ) : (
                          <div className="w-28 h-28 bg-slate-50 flex items-center justify-center text-[10px] text-slate-400">QR CODE</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${socioData.estado === 1 ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                      <span className="text-xs font-medium text-slate-600">{socioData.estado === 1 ? 'Membresía Activa' : 'Membresía Inactiva'}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex gap-3">
                  <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50" onClick={handleRenewQR}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Actualizar QR
                  </Button>
                  <Button className="bg-slate-900 hover:bg-slate-800 text-white shadow-md">
                    <Download className="w-4 h-4 mr-2" />
                    Guardar Imagen
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default SocioDashboardPage;