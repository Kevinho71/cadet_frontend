// ============================================================================
// CONFIGURACIÓN DE VARIABLES DE ENTORNO
// ============================================================================

export const env = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  API_TIMEOUT: 30000,
  APP_NAME: 'CADET',
  APP_VERSION: '1.0.0',
} as const;

export default env;
