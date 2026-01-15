// ============================================================================
// SERVICIO DE PERFILES DE SOCIOS
// ============================================================================

import apiClient from './client';
import { PerfilSocioResponseDTO } from '@/shared/types/api.types';

export const perfilService = {
  /**
   * Obtener todos los perfiles públicos
   */
  getPublicProfiles: async (): Promise<PerfilSocioResponseDTO[]> => {
    const response = await apiClient.get<PerfilSocioResponseDTO[]>('/api/perfiles/publicos');
    return response.data;
  },

  /**
   * Obtener perfil por ID
   */
  getById: async (id: number): Promise<PerfilSocioResponseDTO> => {
    const response = await apiClient.get<PerfilSocioResponseDTO>(`/api/perfiles/${id}`);
    return response.data;
  },

  /**
   * Obtener perfil por ID de socio
   */
  getBySocioId: async (socioId: number): Promise<PerfilSocioResponseDTO> => {
    const response = await apiClient.get<PerfilSocioResponseDTO>(`/api/perfiles/socio/${socioId}`);
    return response.data;
  },

  /**
   * Buscar perfiles por especialidad
   */
  getByEspecialidad: async (especialidad: string): Promise<PerfilSocioResponseDTO[]> => {
    const response = await apiClient.get<PerfilSocioResponseDTO[]>('/api/perfiles/especialidad', {
      params: { q: especialidad },
    });
    return response.data;
  },

  /**
   * Buscar perfiles por ciudad
   */
  getByCiudad: async (ciudad: string): Promise<PerfilSocioResponseDTO[]> => {
    const response = await apiClient.get<PerfilSocioResponseDTO[]>('/api/perfiles/ciudad', {
      params: { q: ciudad },
    });
    return response.data;
  },

  /**
   * Incrementar visualizaciones de un perfil
   */
  incrementViews: async (id: number): Promise<void> => {
    await apiClient.post(`/api/perfiles/${id}/visualizar`);
  },
};

export default perfilService;
