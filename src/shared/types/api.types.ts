// ============================================================================
// TIPOS BASE DE LA API
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  draw: number;
  recordsTotal: number;
  recordsFiltered: number;
}

// ============================================================================
// ROLES Y USUARIOS
// ============================================================================

export interface RolResponseDTO {
  id: number;
  nombre: string;
  estado: number;
}

export interface UsuarioResponseDTO {
  id: number;
  username: string;
  estado: number;
  personaId: number;
  personaCi: string;
  personaNombre: string;
  personaEmail: string;
  roles: RolResponseDTO[];
}

// ============================================================================
// PERSONA Y GEOGRAFÍA
// ============================================================================

export interface PersonaDTO {
  id: number;
  estado: number;
  celular: string;
  ci: string;
  email: string;
  nombrecompleto: string;
  fk_departamento: number;
}

// ============================================================================
// PROFESIÓN E INSTITUCIÓN
// ============================================================================

export interface ProfesionResponseDTO {
  id: number;
  nombre: string;
  estado: number;
}

export interface InstitucionResponseDTO {
  id: number;
  nit: string;
  compania: string;
  institucion: string;
  representante: string;
  correo: string;
  direccion: string;
  telefono: string;
  fax: string;
  host: string;
  port: string;
  estado: number;
  provinciaId: number;
  provinciaNombre: string;
}

// ============================================================================
// SOCIO
// ============================================================================

export interface SocioResponseDTO {
  id: number;
  codigo: number;
  nrodocumento: string;
  matricula: string;
  nombresocio: string;
  fechaemision: string;
  fechaexpiracion: string;
  lejendario: number;
  estado: number;
  personaId: number;
  ci: string;
  nombrecompleto: string;
  email: string;
  celular: number;
  profesionId: number;
  profesionNombre: string;
  institucionId: number;
  institucionNombre: string;
  logoUrl: string;
  qrUrl: string;
}

export interface SocioDTO {
  id?: number;
  codigo?: number;
  nrodocumento: string;
  imagen?: string;
  qr?: string;
  linkqr?: string;
  matricula?: string;
  nombresocio: string;
  fechaemision?: string;
  fechaexpiracion?: string;
  lejendario?: number;
  ci: string;
  nombrecompleto: string;
  email: string;
  celular: number;
  profesionId: number;
  institucionId: number;
  logo?: File;
}

// ============================================================================
// CATÁLOGOS (ESPECIALIDADES, SECTORES, SERVICIOS, IDIOMAS)
// ============================================================================

export interface EspecialidadResponseDTO {
  id: number;
  nombre: string;
  descripcion: string;
  origen: string;
  estado: number;
  fechaCreacion: string;
}

export interface EspecialidadDTO {
  nombre: string;
  descripcion?: string;
  estado: number;
}

export interface SectorResponseDTO {
  id: number;
  nombre: string;
  descripcion: string;
  icono: string;
  origen: string;
  estado: number;
  fechaCreacion: string;
}

export interface SectorDTO {
  nombre: string;
  descripcion?: string;
  icono?: string;
  estado: number;
}

export interface ServicioResponseDTO {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  origen: string;
  estado: number;
  fechaCreacion: string;
}

export interface ServicioDTO {
  nombre: string;
  descripcion?: string;
  categoria?: string;
  estado: number;
}

export interface IdiomaResponseDTO {
  id: number;
  nombre: string;
  estado: number;
  fechaCreacion: string;
}

export interface IdiomaDTO {
  nombre: string;
  estado: number;
}

// ============================================================================
// PERFIL DE SOCIO
// ============================================================================

export interface SocioIdiomaResponseDTO {
  id: number;
  idioma: IdiomaResponseDTO;
  nivel: string;
}

export interface SocioIdiomaDTO {
  idiomaId: number;
  nivel: string;
}

export interface PerfilSocioResponseDTO {
  id: number;
  socioId: number;
  nombre: string;
  email: string;
  telefono: string;
  tituloProfesional: string;
  especialidad?: string;
  anosExperiencia: number;
  resumenProfesional: string;
  modalidadTrabajo: string;
  ciudad: string;
  zona: string;
  fotoPerfilUrl: string;
  fotoBannerUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  whatsapp: string;
  sitioWeb: string;
  perfilPublico: boolean;
  permiteContacto: boolean;
  visualizaciones: number;
  fechaCreacion: string;
  fechaActualizacion: string;
  estado: number;
  idiomas: SocioIdiomaResponseDTO[];
  sectores: SectorResponseDTO[];
  servicios: ServicioResponseDTO[];
  especialidades: EspecialidadResponseDTO[];
}

export interface PerfilSocioDTO {
  socioId: number;
  tituloProfesional?: string;
  especialidad?: string;
  anosExperiencia?: number;
  resumenProfesional?: string;
  modalidadTrabajo?: string;
  ciudad?: string;
  zona?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  whatsapp?: string;
  sitioWeb?: string;
  perfilPublico?: boolean;
  permiteContacto?: boolean;
  estado?: number;
  idiomas?: SocioIdiomaDTO[];
  sectorIds?: number[];
  servicioIds?: number[];
  especialidadIds?: number[];
}

// ============================================================================
// CATÁLOGO (EMPRESAS ALIADAS / CLUB DE BENEFICIOS)
// ============================================================================

export interface CatalogoResponseDTO {
  id: number;
  codigo: number;
  nit: string;
  nombre: string;
  descripcion: string;
  direccion: string;
  descuentos: string[];
  tipo: string;
  longitud: string | null;
  latitud: string | null;
  estado: number;
  logoUrl: string;
  imagenesUrls: string[];
  pais?: number;
  departamento?: number;
  provincia?: number;
}

export interface CatalogoDTO {
  nit: string;
  nombre: string;
  descripcion?: string;
  direccion?: string;
  descuentos?: string[];
  tipo?: string;
  longitud?: string;
  latitud?: string;
  estado: number;
  pais?: number;
  departamento?: number;
  provincia?: number;
}

// ============================================================================
// AUTENTICACIÓN
// ============================================================================

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  personaId: number;
  username: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  roles: string[];
}

// ============================================================================
// OAUTH2
// ============================================================================

export interface OAuth2CallbackParams {
  token?: string;
  personaId?: string;
  email?: string;
  isNewUser?: string;
  error?: string;
}

export interface OAuth2User {
  token: string;
  personaId: number;
  email: string;
  isNewUser: boolean;
  roles: string[];
}
