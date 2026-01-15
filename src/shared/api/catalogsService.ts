// ============================================================================
// SERVICIO DE CATÁLOGOS (ESPECIALIDADES, SECTORES, SERVICIOS, IDIOMAS)
// ============================================================================

import apiClient from './client';
import {
  EspecialidadResponseDTO,
  SectorResponseDTO,
  ServicioResponseDTO,
  IdiomaResponseDTO,
  ProfesionResponseDTO,
} from '@/shared/types/api.types';

export const catalogsService = {
  // Especialidades
  especialidades: {
    getAll: async (): Promise<EspecialidadResponseDTO[]> => {
      const response = await apiClient.get<EspecialidadResponseDTO[]>('/api/especialidades');
      return response.data;
    },
    getActive: async (): Promise<EspecialidadResponseDTO[]> => {
      const response = await apiClient.get<EspecialidadResponseDTO[]>('/api/especialidades/estado/1');
      return response.data;
    },
  },

  // Sectores
  sectores: {
    getAll: async (): Promise<SectorResponseDTO[]> => {
      const response = await apiClient.get<SectorResponseDTO[]>('/api/sectores');
      return response.data;
    },
    getActive: async (): Promise<SectorResponseDTO[]> => {
      const response = await apiClient.get<SectorResponseDTO[]>('/api/sectores/estado/1');
      return response.data;
    },
  },

  // Servicios
  servicios: {
    getAll: async (): Promise<ServicioResponseDTO[]> => {
      const response = await apiClient.get<ServicioResponseDTO[]>('/api/servicios');
      return response.data;
    },
    getActive: async (): Promise<ServicioResponseDTO[]> => {
      const response = await apiClient.get<ServicioResponseDTO[]>('/api/servicios/estado/1');
      return response.data;
    },
  },

  // Idiomas
  idiomas: {
    getAll: async (): Promise<IdiomaResponseDTO[]> => {
      const response = await apiClient.get<IdiomaResponseDTO[]>('/api/idiomas');
      return response.data;
    },
    getActive: async (): Promise<IdiomaResponseDTO[]> => {
      const response = await apiClient.get<IdiomaResponseDTO[]>('/api/idiomas/estado/1');
      return response.data;
    },
  },

  // Profesiones
  profesiones: {
    getAll: async (): Promise<ProfesionResponseDTO[]> => {
      const response = await apiClient.get<ProfesionResponseDTO[]>('/api/profesiones');
      return response.data;
    },
    getActive: async (): Promise<ProfesionResponseDTO[]> => {
      const response = await apiClient.get<ProfesionResponseDTO[]>('/api/profesiones/estado/1');
      return response.data;
    },
  },
};

export default catalogsService;
