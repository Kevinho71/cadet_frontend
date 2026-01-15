// ============================================================================
// RUTAS DE LA APLICACIÓN
// ============================================================================

export const ROUTES = {
  // Públicas
  HOME: '/',
  NOSOTROS: '/nosotros',
  DIRECTORIO: '/directorio',
  AFILIACION: '/afiliacion',
  BENEFICIOS: '/beneficios',
  NOTICIAS: '/noticias',
  NOTICIA_DETALLE: '/noticias/:slug',
  CONTACTO: '/contacto',
  
  // Auth
  LOGIN: '/login',
  
  // Oficina Virtual (Privadas)
  VIRTUAL_OFFICE: '/oficina-virtual',
  VIRTUAL_OFFICE_DASHBOARD: '/oficina-virtual/dashboard',
  VIRTUAL_OFFICE_PERFIL: '/oficina-virtual/perfil',
  VIRTUAL_OFFICE_CREDENCIAL: '/oficina-virtual/credencial',
  VIRTUAL_OFFICE_BENEFICIOS: '/oficina-virtual/mis-beneficios',
  VIRTUAL_OFFICE_DOCUMENTOS: '/oficina-virtual/documentos',
  VIRTUAL_OFFICE_PAGOS: '/oficina-virtual/pagos',
  
  // Admin (Privadas)
  ADMIN: '/admin',
  ADMIN_SOCIOS: '/admin/socios',
  ADMIN_EMPRESAS: '/admin/empresas',
  ADMIN_CMS: '/admin/cms',
} as const;

export default ROUTES;
