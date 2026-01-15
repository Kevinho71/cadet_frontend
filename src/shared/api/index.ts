// ============================================================================
// BARREL EXPORT - API SERVICES
// ============================================================================

export { default as apiClient } from './client';
export { default as authService } from './authService';
export { default as perfilService } from './perfilService';
export { default as catalogoService } from './catalogoService';
export { default as catalogsService } from './catalogsService';

// Re-export de tipos
export type * from '@/shared/types/api.types';
