// ============================================================================
// SERVICIO DE PERFILES DE SOCIOS
// ============================================================================

import apiClient from './client';
import type { PerfilSocioResponseDTO, PerfilSocioDTO } from '@/shared/types/api.types';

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
   * Crear o actualizar perfil
   */
  createOrUpdate: async (data: PerfilSocioDTO, fotoPerfil?: File, fotoBanner?: File): Promise<PerfilSocioResponseDTO> => {
    const formData = new FormData();
    
    // Agregar datos del perfil como JSON
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    // Agregar archivos si existen
    if (fotoPerfil) {
      formData.append('fotoPerfil', fotoPerfil);
    }
    if (fotoBanner) {
      formData.append('fotoBanner', fotoBanner);
    }

    const response = await apiClient.post<PerfilSocioResponseDTO>('/api/perfiles', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Actualizar perfil existente
   */
  update: async (id: number, data: PerfilSocioDTO, fotoPerfil?: File, fotoBanner?: File): Promise<PerfilSocioResponseDTO> => {
    const formData = new FormData();
    
    // Agregar datos del perfil
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    // Agregar archivos si existen
    if (fotoPerfil) {
      formData.append('fotoPerfil', fotoPerfil);
    }
    if (fotoBanner) {
      formData.append('fotoBanner', fotoBanner);
    }

    const response = await apiClient.put<PerfilSocioResponseDTO>(`/api/perfiles/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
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
  
  /**
   * Eliminar foto de perfil
   */
  deleteFotoPerfil: async (id: number): Promise<PerfilSocioResponseDTO> => {
    const response = await apiClient.delete<PerfilSocioResponseDTO>(`/api/perfiles/${id}/foto-perfil`);
    return response.data;
  },

  /**
   * Eliminar foto de banner
   */
  deleteFotoBanner: async (id: number): Promise<PerfilSocioResponseDTO> => {
    const response = await apiClient.delete<PerfilSocioResponseDTO>(`/api/perfiles/${id}/foto-banner`);
    return response.data;
  },
};

export default perfilService;
