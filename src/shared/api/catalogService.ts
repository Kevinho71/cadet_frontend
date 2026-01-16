// ============================================================================
// SERVICIO DE CATÁLOGOS (ESPECIALIDADES, SECTORES, SERVICIOS, IDIOMAS)
// ============================================================================

import apiClient from './client';
import type {
  EspecialidadResponseDTO,
  SectorResponseDTO,
  ServicioResponseDTO,
  IdiomaResponseDTO,
} from '@/shared/types/api.types';

export const catalogService = {
  // ============ ESPECIALIDADES ============
  getEspecialidades: async (): Promise<EspecialidadResponseDTO[]> => {
    const response = await apiClient.get<EspecialidadResponseDTO[]>('/api/especialidades');
    return response.data;
  },

  getEspecialidadesByEstado: async (estado: number = 1): Promise<EspecialidadResponseDTO[]> => {
    const response = await apiClient.get<EspecialidadResponseDTO[]>(`/api/especialidades/estado/${estado}`);
    return response.data;
  },

  // ============ SECTORES ============
  getSectores: async (): Promise<SectorResponseDTO[]> => {
    const response = await apiClient.get<SectorResponseDTO[]>('/api/sectores');
    return response.data;
  },

  getSectoresByEstado: async (estado: number = 1): Promise<SectorResponseDTO[]> => {
    const response = await apiClient.get<SectorResponseDTO[]>(`/api/sectores/estado/${estado}`);
    return response.data;
  },

  // ============ SERVICIOS ============
  getServicios: async (): Promise<ServicioResponseDTO[]> => {
    const response = await apiClient.get<ServicioResponseDTO[]>('/api/servicios');
    return response.data;
  },

  getServiciosByEstado: async (estado: number = 1): Promise<ServicioResponseDTO[]> => {
    const response = await apiClient.get<ServicioResponseDTO[]>(`/api/servicios/estado/${estado}`);
    return response.data;
  },

  // ============ IDIOMAS ============
  getIdiomas: async (): Promise<IdiomaResponseDTO[]> => {
    const response = await apiClient.get<IdiomaResponseDTO[]>('/api/idiomas');
    return response.data;
  },

  getIdiomasByEstado: async (estado: number = 1): Promise<IdiomaResponseDTO[]> => {
    const response = await apiClient.get<IdiomaResponseDTO[]>(`/api/idiomas/estado/${estado}`);
    return response.data;
  },
};

export default catalogService;
