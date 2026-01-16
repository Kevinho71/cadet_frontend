import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { perfilService, catalogService, authService } from '@/shared/api';
import type {
  PerfilSocioResponseDTO,
  PerfilSocioDTO,
  EspecialidadResponseDTO,
  SectorResponseDTO,
  ServicioResponseDTO,
  IdiomaResponseDTO,
} from '@/shared/types/api.types';
import ROUTES from '@/shared/constants/routes';
import env from '@/config/env';
import { 
  User, 
  Save, 
  X, 
  Upload, 
  Trash2,
  ArrowLeft,
  Briefcase,
  Globe,
  Phone,
} from 'lucide-react';

export function EditarPerfilPage() {
  const navigate = useNavigate();
  const hasLoadedData = useRef(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Datos del perfil
  const [perfil, setPerfil] = useState<PerfilSocioResponseDTO | null>(null);
  const [isCreatingProfile, setIsCreatingProfile] = useState(false);
  
  // Datos del socio (para pre-rellenar)
  const [socioData, setSocioData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    personaId: 0,
  });
  
  // Catálogos
  const [especialidades, setEspecialidades] = useState<EspecialidadResponseDTO[]>([]);
  const [sectores, setSectores] = useState<SectorResponseDTO[]>([]);
  const [servicios, setServicios] = useState<ServicioResponseDTO[]>([]);
  const [idiomas, setIdiomas] = useState<IdiomaResponseDTO[]>([]);

  // Form data
  const [formData, setFormData] = useState<PerfilSocioDTO>({
    socioId: 0,
    tituloProfesional: '',
    anosExperiencia: 0,
    resumenProfesional: '',
    modalidadTrabajo: '',
    ciudad: '',
    zona: '',
    linkedinUrl: '',
    facebookUrl: '',
    twitterUrl: '',
    instagramUrl: '',
    whatsapp: '',
    sitioWeb: '',
    perfilPublico: true,
    permiteContacto: true,
    idiomas: [],
    sectorIds: [],
    servicioIds: [],
    especialidadIds: [],
  });

  // Archivos
  const [fotoPerfil, setFotoPerfil] = useState<File | null>(null);
  const [fotoBanner, setFotoBanner] = useState<File | null>(null);
  const [previewPerfil, setPreviewPerfil] = useState<string | null>(null);
  const [previewBanner, setPreviewBanner] = useState<string | null>(null);

  // Idiomas temporales para agregar
  const [nuevoIdioma, setNuevoIdioma] = useState({ idiomaId: 0, nivel: '' });

  const loadData = async () => {
    // Evitar llamadas duplicadas en modo desarrollo de React
    if (hasLoadedData.current) return;
    hasLoadedData.current = true;
    
    setIsLoading(true);
    try {
      // Obtener token y decodificarlo para extraer socioId
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('No se encontró el token de autenticación');
      }

      // Decodificar JWT para obtener socioId
      const decodedToken = authService.decodeJWT(token);
      const socioId = decodedToken?.socioId;
      const personaId = decodedToken?.personaId;
      
      if (!socioId) {
        throw new Error('No se encontró el ID del socio en el token');
      }

      // Obtener datos completos del usuario para tener personaNombre
      let personaNombre = '';
      let personaEmail = '';
      
      try {
        const usuarioData = await authService.me();
        personaNombre = usuarioData.personaNombre || '';
        personaEmail = usuarioData.personaEmail || '';
        // El teléfono lo obtendremos del perfil si existe
      } catch (userError) {
        console.warn('No se pudo obtener datos del usuario:', userError);
        // Fallback a valores del localStorage
        personaNombre = localStorage.getItem('username') || '';
        personaEmail = localStorage.getItem('userEmail') || '';
      }

      // Guardar datos del socio para pre-rellenar
      setSocioData({
        nombre: personaNombre,
        email: personaEmail,
        telefono: '', // Se obtendrá del backend si existe el perfil
        personaId: personaId || 0,
      });

      // Intentar cargar perfil del socio
      try {
        const perfilData = await perfilService.getBySocioId(socioId);
        setPerfil(perfilData);
        setIsCreatingProfile(false);

        // Actualizar datos del socio con info del perfil
        setSocioData({
          nombre: perfilData.nombre || personaNombre,
          email: perfilData.email || personaEmail,
          telefono: perfilData.telefono || '',
          personaId: personaId || 0,
        });

        // Llenar formulario con datos existentes
        setFormData({
          socioId: perfilData.socioId,
          tituloProfesional: perfilData.tituloProfesional || '',
          anosExperiencia: perfilData.anosExperiencia || 0,
          resumenProfesional: perfilData.resumenProfesional || '',
          modalidadTrabajo: perfilData.modalidadTrabajo || '',
          ciudad: perfilData.ciudad || '',
          zona: perfilData.zona || '',
          linkedinUrl: perfilData.linkedinUrl || '',
          facebookUrl: perfilData.facebookUrl || '',
          twitterUrl: perfilData.twitterUrl || '',
          instagramUrl: perfilData.instagramUrl || '',
          whatsapp: perfilData.whatsapp || '',
          sitioWeb: perfilData.sitioWeb || '',
          perfilPublico: perfilData.perfilPublico,
          permiteContacto: perfilData.permiteContacto,
          idiomas: perfilData.idiomas?.map(i => ({ idiomaId: i.idioma.id, nivel: i.nivel })) || [],
          sectorIds: perfilData.sectores?.map(s => s.id) || [],
          servicioIds: perfilData.servicios?.map(s => s.id) || [],
          especialidadIds: perfilData.especialidades?.map(e => e.id) || [],
        });
      } catch (perfilError: unknown) {
        // Si el perfil no existe (404), cambiar a modo creación
        const error = perfilError as { response?: { status?: number } };
        if (error.response?.status === 404) {
          console.log('Perfil no encontrado - Primera vez del socio');
          setIsCreatingProfile(true);
          
          // Inicializar formulario vacío con socioId correcto
          setFormData({
            ...formData,
            socioId: socioId,
          });
        } else {
          throw perfilError;
        }
      }

      // Cargar catálogos (siempre necesarios)
      const [especialidadesData, sectoresData, serviciosData, idiomasData] = await Promise.all([
        catalogService.getEspecialidadesByEstado(1),
        catalogService.getSectoresByEstado(1),
        catalogService.getServiciosByEstado(1),
        catalogService.getIdiomasByEstado(1),
      ]);

      setEspecialidades(especialidadesData);
      setSectores(sectoresData);
      setServicios(serviciosData);
      setIdiomas(idiomasData);

    } catch (err) {
      console.error('Error al cargar datos:', err);
      setError('Error al cargar los datos del perfil');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, tipo: 'perfil' | 'banner') => {
    const file = e.target.files?.[0];
    if (file) {
      if (tipo === 'perfil') {
        setFotoPerfil(file);
        setPreviewPerfil(URL.createObjectURL(file));
      } else {
        setFotoBanner(file);
        setPreviewBanner(URL.createObjectURL(file));
      }
    }
  };

  const handleAgregarIdioma = () => {
    if (nuevoIdioma.idiomaId && nuevoIdioma.nivel) {
      setFormData({
        ...formData,
        idiomas: [...(formData.idiomas || []), nuevoIdioma],
      });
      setNuevoIdioma({ idiomaId: 0, nivel: '' });
    }
  };

  const handleEliminarIdioma = (index: number) => {
    const nuevosIdiomas = formData.idiomas?.filter((_, i) => i !== index) || [];
    setFormData({ ...formData, idiomas: nuevosIdiomas });
  };

  const toggleSelection = (tipo: 'sectores' | 'servicios' | 'especialidades', id: number) => {
    const keyMap: Record<string, 'sectorIds' | 'servicioIds' | 'especialidadIds'> = {
      'sectores': 'sectorIds',
      'servicios': 'servicioIds',
      'especialidades': 'especialidadIds'
    };

    const key = keyMap[tipo];
    const current = formData[key] || [];
    
    if (current.includes(id)) {
      setFormData({ ...formData, [key]: current.filter(item => item !== id) });
    } else {
      setFormData({ ...formData, [key]: [...current, id] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      if (isCreatingProfile) {
        // Primera vez - Crear perfil
        await perfilService.createOrUpdate(
          formData,
          fotoPerfil || undefined,
          fotoBanner || undefined
        );
        setSuccess('¡Perfil creado exitosamente! Bienvenido a CADET.');
      } else {
        // Ya existe - Actualizar perfil
        if (!perfil) {
          throw new Error('No se ha cargado el perfil');
        }
        
        await perfilService.update(
          perfil.id,
          formData,
          fotoPerfil || undefined,
          fotoBanner || undefined
        );
        setSuccess('¡Perfil actualizado exitosamente!');
      }

      setTimeout(() => {
        navigate(ROUTES.DASHBOARD);
      }, 2000);
    } catch (err: unknown) {
      console.error('Error al guardar:', err);
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || `Error al ${isCreatingProfile ? 'crear' : 'actualizar'} el perfil`);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate(ROUTES.DASHBOARD)}
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Volver
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {isCreatingProfile ? 'Crear Mi Perfil Profesional' : 'Editar Mi Perfil'}
                </h1>
                <p className="text-sm text-gray-600">
                  {isCreatingProfile 
                    ? '¡Bienvenido! Completa tu perfil para aparecer en el directorio de socios' 
                    : 'Gestiona tu información pública en el directorio'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-6xl mx-auto px-4 py-8">
        {/* Mensaje de bienvenida para primer perfil */}
        {isCreatingProfile && (
          <div className="mb-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-bold text-blue-900">¡Completa tu perfil profesional!</h3>
                <p className="mt-2 text-sm text-blue-700">
                  Es tu primera vez en CADET. Completa tu información para aparecer en el directorio de socios 
                  y conectar con otros profesionales. Los campos de <strong>nombre, correo y teléfono</strong> se rellenarán automáticamente.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Mensajes */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-600">{success}</p>
          </div>
        )}

        <div className="space-y-6">
          {/* Fotos de Perfil y Banner */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <User className="w-5 h-5 mr-2" />
              Fotos de Perfil
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Foto de Perfil */}
              <div>
                <Label>Foto de Perfil</Label>
                <div className="mt-2">
                  {(previewPerfil || perfil?.fotoPerfilUrl) && (
                    <div className="mb-4 relative">
                      <img
                        src={previewPerfil || `${env.API_BASE_URL}${perfil?.fotoPerfilUrl}`}
                        alt="Preview perfil"
                        className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewPerfil(null);
                          setFotoPerfil(null);
                        }}
                        className="absolute top-0 right-0 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  <label className="cursor-pointer">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-primary transition-colors">
                      <div className="flex flex-col items-center">
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">Subir nueva foto</span>
                        <span className="text-xs text-gray-400 mt-1">JPG/PNG máx. 2MB</span>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={(e) => handleFileChange(e, 'perfil')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Foto de Banner */}
              <div>
                <Label>Foto de Banner</Label>
                <div className="mt-2">
                  {(previewBanner || perfil?.fotoBannerUrl) && (
                    <div className="mb-4 relative">
                      <img
                        src={previewBanner || `${env.API_BASE_URL}${perfil?.fotoBannerUrl}`}
                        alt="Preview banner"
                        className="w-full h-32 rounded-lg object-cover border-2 border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewBanner(null);
                          setFotoBanner(null);
                        }}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  <label className="cursor-pointer">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-primary transition-colors">
                      <div className="flex flex-col items-center">
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">Subir nuevo banner</span>
                        <span className="text-xs text-gray-400 mt-1">JPG/PNG máx. 2MB</span>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={(e) => handleFileChange(e, 'banner')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Datos Personales (NO EDITABLES) */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <User className="w-5 h-5 mr-2" />
              Datos Personales (Solo lectura)
            </h2>
            {isCreatingProfile && (
              <p className="text-sm text-gray-600 mb-4 italic">
                Estos campos se rellenarán automáticamente con tu información de registro
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Nombre Completo</Label>
                <Input
                  value={socioData.nombre}
                  placeholder={isCreatingProfile ? 'Se rellenará automáticamente' : ''}
                  disabled
                  className="bg-gray-50 cursor-not-allowed"
                />
              </div>
              <div>
                <Label>Correo Electrónico</Label>
                <Input
                  value={socioData.email}
                  placeholder={isCreatingProfile ? 'Se rellenará automáticamente' : ''}
                  disabled
                  className="bg-gray-50 cursor-not-allowed"
                />
              </div>
              <div>
                <Label>Teléfono</Label>
                <Input
                  value={socioData.telefono}
                  placeholder={isCreatingProfile ? 'Se rellenará automáticamente' : ''}
                  disabled
                  className="bg-gray-50 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Información Profesional */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Briefcase className="w-5 h-5 mr-2" />
              Información Profesional
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tituloProfesional">Título Profesional *</Label>
                  <Input
                    id="tituloProfesional"
                    value={formData.tituloProfesional}
                    onChange={(e) => setFormData({ ...formData, tituloProfesional: e.target.value })}
                    placeholder="Ej: Ingeniero Comercial"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="anosExperiencia">Años de Experiencia *</Label>
                  <Input
                    id="anosExperiencia"
                    type="number"
                    min="0"
                    value={formData.anosExperiencia}
                    onChange={(e) => setFormData({ ...formData, anosExperiencia: parseInt(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="resumenProfesional">Resumen Profesional *</Label>
                <Textarea
                  id="resumenProfesional"
                  value={formData.resumenProfesional}
                  onChange={(e) => setFormData({ ...formData, resumenProfesional: e.target.value })}
                  placeholder="Describe tu experiencia profesional..."
                  rows={4}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="modalidadTrabajo">Modalidad de Trabajo *</Label>
                  <select
                    id="modalidadTrabajo"
                    value={formData.modalidadTrabajo}
                    onChange={(e) => setFormData({ ...formData, modalidadTrabajo: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Seleccionar...</option>
                    <option value="presencial">Presencial</option>
                    <option value="remoto">Remoto</option>
                    <option value="hibrido">Híbrido</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="ciudad">Ciudad *</Label>
                  <Input
                    id="ciudad"
                    value={formData.ciudad}
                    onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                    placeholder="Ej: Tarija"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="zona">Zona</Label>
                  <Input
                    id="zona"
                    value={formData.zona}
                    onChange={(e) => setFormData({ ...formData, zona: e.target.value })}
                    placeholder="Ej: Las Panosas"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Especialidades */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Áreas de Especialidad</h2>
            <div className="flex flex-wrap gap-2">
              {especialidades.map(esp => (
                <button
                  key={esp.id}
                  type="button"
                  onClick={() => toggleSelection('especialidades', esp.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    formData.especialidadIds?.includes(esp.id)
                      ? 'bg-emerald-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {esp.nombre}
                </button>
              ))}
            </div>
          </div>

          {/* Sectores */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Sectores de Enfoque</h2>
            <div className="flex flex-wrap gap-2">
              {sectores.map(sector => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => toggleSelection('sectores', sector.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    formData.sectorIds?.includes(sector.id)
                      ? 'bg-emerald-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {sector.nombre}
                </button>
              ))}
            </div>
          </div>

          {/* Servicios */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Servicios Profesionales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {servicios.map(servicio => (
                <label
                  key={servicio.id}
                  className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    formData.servicioIds?.includes(servicio.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.servicioIds?.includes(servicio.id)}
                    onChange={() => toggleSelection('servicios', servicio.id)}
                    className="mt-1 mr-3 w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"    
                  />
                  <div>
                    <div className="font-medium text-gray-900">{servicio.nombre}</div>
                    {servicio.descripcion && (
                      <div className="text-sm text-gray-600 mt-1">{servicio.descripcion}</div>
                    )}
                    {servicio.categoria && (
                      <div className="text-xs text-gray-500 mt-1">
                        <span className="px-2 py-1 bg-gray-100 rounded">{servicio.categoria}</span>
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Idiomas */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Idiomas</h2>
            
            {/* Lista de idiomas agregados */}
            <div className="space-y-2 mb-4">
              {formData.idiomas?.map((idioma, index) => {
                const idiomaData = idiomas.find(i => i.id === idioma.idiomaId);
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-medium">{idiomaData?.nombre}</span>
                      <span className="ml-2 text-sm text-gray-600">- {idioma.nivel}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEliminarIdioma(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Agregar nuevo idioma */}
            <div className="flex gap-2">
              <select
                value={nuevoIdioma.idiomaId}
                onChange={(e) => setNuevoIdioma({ ...nuevoIdioma, idiomaId: parseInt(e.target.value) })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="0">Seleccionar idioma...</option>
                {idiomas.map(idioma => (
                  <option key={idioma.id} value={idioma.id}>{idioma.nombre}</option>
                ))}
              </select>
              <select
                value={nuevoIdioma.nivel}
                onChange={(e) => setNuevoIdioma({ ...nuevoIdioma, nivel: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="">Nivel...</option>
                <option value="Básico">Básico</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
                <option value="Nativo">Nativo</option>
              </select>
              <Button
                type="button"
                onClick={handleAgregarIdioma}
                disabled={!nuevoIdioma.idiomaId || !nuevoIdioma.nivel}
              >
                Agregar
              </Button>
            </div>
          </div>

          {/* Redes Sociales y Contacto */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Globe className="w-5 h-5 mr-2" />
              Redes Sociales y Contacto
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className='flex flex-col gap-2'>
                <Label htmlFor="whatsapp">WhatsApp</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="whatsapp"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="pl-10"
                    placeholder="Número de WhatsApp"
                  />
                </div>
              </div>
              <div className='flex flex-col gap-2'  >
                <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                <Input
                  id="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                />
              </div>
              <div className='flex flex-col gap-2'>
                <Label htmlFor="facebookUrl">Facebook URL</Label>
                <Input
                  id="facebookUrl"
                  value={formData.facebookUrl}
                  onChange={(e) => setFormData({ ...formData, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/..."
                />
              </div>
              <div className='flex flex-col gap-2'>
                <Label htmlFor="twitterUrl">Twitter/X URL</Label>
                <Input
                  id="twitterUrl"
                  value={formData.twitterUrl || ''}
                  onChange={(e) => setFormData({ ...formData, twitterUrl: e.target.value })}
                  placeholder="https://twitter.com/..."
                />
              </div>
              <div className='flex flex-col gap-2'>
                <Label htmlFor="instagramUrl">Instagram URL</Label>
                <Input
                  id="instagramUrl"
                  value={formData.instagramUrl || ''}
                  onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div className='flex flex-col gap-2'>
                <Label htmlFor="sitioWeb">Sitio Web Personal</Label>
                <Input
                  id="sitioWeb"
                  value={formData.sitioWeb}
                  onChange={(e) => setFormData({ ...formData, sitioWeb: e.target.value })}
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>

          {/* Configuración de Privacidad */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Configuración de Privacidad</h2>
            <div className="space-y-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.perfilPublico}
                  onChange={(e) => setFormData({ ...formData, perfilPublico: e.target.checked })}
                  className="w-5 h-5 text-primary rounded"
                />
                <span className="ml-3">
                  <div className="font-medium">Perfil Público</div>
                  <div className="text-sm text-gray-600">Tu perfil será visible en el directorio público</div>
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.permiteContacto}
                  onChange={(e) => setFormData({ ...formData, permiteContacto: e.target.checked })}
                  className="w-5 h-5 text-primary rounded"
                />
                <span className="ml-3">
                  <div className="font-medium">Permitir Contacto</div>
                  <div className="text-sm text-gray-600">Otros usuarios pueden contactarte</div>
                </span>
              </label>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="flex items-center justify-end space-x-4 sticky bottom-0 bg-white border-t p-4 rounded-lg shadow-lg">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(ROUTES.DASHBOARD)}
              disabled={isSaving}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSaving}
              className="min-w-[150px]"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  {isCreatingProfile ? 'Creando...' : 'Guardando...'}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {isCreatingProfile ? 'Crear Perfil' : 'Guardar Cambios'}
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default EditarPerfilPage;
