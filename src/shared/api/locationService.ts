// ============================================================================
// SERVICIO DE UBICACIONES GEOGRÁFICAS
// ============================================================================

import apiClient from './client';

export interface PaisDTO {
  id: number;
  nombre: string;
  estado: number;
}

export interface DepartamentoDTO {
  id: number;
  nombre: string;
  abreviacion: string;
  estado: number;
  paisId: number;
}

export interface ProvinciaDTO {
  id: number;
  nombre: string;
  estado: number;
  departamentoId: number;
}

export interface LocationsAllDTO {
  paises: PaisDTO[];
  departamentos: DepartamentoDTO[];
  provincias: ProvinciaDTO[];
}

export const locationService = {
  /**
   * Obtener todos los datos de ubicaciones (recomendado para formularios)
   */
  getAll: async (): Promise<LocationsAllDTO> => {
    const response = await apiClient.get<LocationsAllDTO>('/api/locations/all');
    return response.data;
  },

  /**
   * Obtener solo países
   */
  getCountries: async (): Promise<PaisDTO[]> => {
    const response = await apiClient.get<PaisDTO[]>('/api/locations/countries');
    return response.data;
  },

  /**
   * Obtener departamentos (filtrados por país opcional)
   */
  getDepartments: async (paisId?: number): Promise<DepartamentoDTO[]> => {
    const response = await apiClient.get<DepartamentoDTO[]>('/api/locations/departments', {
      params: paisId ? { paisId } : undefined,
    });
    return response.data;
  },

  /**
   * Obtener provincias (filtradas por departamento opcional)
   */
  getProvinces: async (departamentoId?: number): Promise<ProvinciaDTO[]> => {
    const response = await apiClient.get<ProvinciaDTO[]>('/api/locations/provinces', {
      params: departamentoId ? { departamentoId } : undefined,
    });
    return response.data;
  },
};

export default locationService;
