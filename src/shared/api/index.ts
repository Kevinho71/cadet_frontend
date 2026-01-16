// ============================================================================
// BARREL EXPORT - API SERVICES
// ============================================================================

export { default as apiClient } from './client';
export { default as authService } from './authService';
export { default as perfilService } from './perfilService';
export { default as catalogService } from './catalogService';
export { default as catalogoService } from './catalogoService';
export { default as catalogsService } from './catalogsService';
export { default as socioService } from './socioService';
export { default as empresaService } from './empresaService';
export { usuarioService } from './usuarioService';

// Re-export de tipos
export type * from '@/shared/types/api.types';
