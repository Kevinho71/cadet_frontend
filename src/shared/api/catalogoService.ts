// ============================================================================
// SERVICIO DE CATÁLOGOS (EMPRESAS ALIADAS / CLUB DE BENEFICIOS)
// ============================================================================

import apiClient from './client';
import type { CatalogoResponseDTO } from '@/shared/types/api.types';

export const catalogoService = {
  /**
   * Obtener todos los catálogos (activos e inactivos)
   */
  getAll: async (): Promise<CatalogoResponseDTO[]> => {
    const response = await apiClient.get<CatalogoResponseDTO[]>('/api/catalogos');
    return response.data;
  },

  /**
   * Obtener solo catálogos activos
   */
  getActive: async (): Promise<CatalogoResponseDTO[]> => {
    const response = await apiClient.get<CatalogoResponseDTO[]>('/api/catalogos/active');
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
   * Crear nuevo catálogo
   */
  create: async (data: FormData): Promise<CatalogoResponseDTO> => {
    const response = await apiClient.post<CatalogoResponseDTO>('/api/catalogos', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Actualizar catálogo existente
   */
  update: async (id: number, data: FormData): Promise<CatalogoResponseDTO> => {
    const response = await apiClient.put<CatalogoResponseDTO>(`/api/catalogos/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Cambiar estado del catálogo (activar/desactivar)
   */
  changeStatus: async (id: number): Promise<CatalogoResponseDTO> => {
    const response = await apiClient.patch<CatalogoResponseDTO>(`/api/catalogos/${id}/status`);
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
