// ============================================================================
// SERVICIO DE CATÁLOGOS (EMPRESAS ALIADAS / CLUB DE BENEFICIOS)
// ============================================================================

import apiClient from './client';
import { CatalogoResponseDTO } from '@/shared/types/api.types';

export const catalogoService = {
  /**
   * Obtener todos los catálogos activos
   */
  getAll: async (): Promise<CatalogoResponseDTO[]> => {
    const response = await apiClient.get<CatalogoResponseDTO[]>('/api/catalogos');
    return response.data;
  },

  /**
   * Obtener catálogo por ID
   */
  getById: async (id: number): Promise<CatalogoResponseDTO> => {
    const response = await apiClient.get<CatalogoResponseDTO>(`/api/catalogos/${id}`);
    return response.data;
  },

  /**
   * Obtener logo de catálogo
   */
  getLogoUrl: (filename: string): string => {
    return `${apiClient.defaults.baseURL}/api/catalogos/logo/${filename}`;
  },

  /**
   * Obtener imagen de catálogo
   */
  getImageUrl: (filename: string): string => {
    return `${apiClient.defaults.baseURL}/api/catalogos/imagenes/${filename}`;
  },
};

export default catalogoService;
