// ============================================================================
// SERVICIO DE SOCIOS (PARTNERS)
// ============================================================================

import apiClient from './client';

export interface SocioResponseDTO {
  id: number;
  codigo: number;
  nrodocumento: string;
  matricula: string;
  nombresocio: string;
  fechaemision: string;
  fechaexpiracion: string;
  estado: number;
  imagen: string;
  lejendario?: number;
  personaId: number;
  personaCi: string;
  personaNombre: string;
  personaEmail: string;
  personaCelular?: number | string; // Puede venir como número o string del backend
  celular?: number; // Campo alternativo
  profesion: string;
  institucion: string;
  usuario?: {
    id: number;
    username: string;
    estado: number;
    roles: string[];
  };
  empresas: Array<{
    id: number;
    codigo: number;
    nit: string;
    nombre: string;
    descripcion: string | null;
    direccion: string | null;
    tipo: string | null;
    nombrelogo: string;
    estado: number;
  }>;
}

export interface SocioDTO {
  numeroDocumento: string;
  tipoDocumento: string;
  fechaIngreso: string;
  profesionId: number;
  institucionId: number;
  personaId: number;
  catalogoIds: number[];
}

export interface CreateUsuarioDTO {
  username: string;
  password: string;
  estado: number;
  personaId: number;
  roleIds: number[];
}

export const socioService = {
  /**
   * Obtener todos los socios con información completa (usuario y empresas)
   */
  getAll: async (): Promise<SocioResponseDTO[]> => {
    const response = await apiClient.get<SocioResponseDTO[]>('/api/partners/complete');
    return response.data;
  },

  /**
   * Obtener todos los socios con paginación
   */
  getDatatable: async (params: {
    page?: number;
    size?: number;
    search?: string;
    estado?: number;
  }) => {
    const response = await apiClient.get('/api/partners/datatable', { params });
    return response.data;
  },

  /**
   * Obtener socio por ID
   */
  getById: async (id: number): Promise<SocioResponseDTO> => {
    const response = await apiClient.get<SocioResponseDTO>(`/api/partners/${id}`);
    return response.data;
  },

  /**
   * Crear nuevo socio
   * Body esperado (FormData):
   * - ci, nombrecompleto, email, celular (datos de persona)
   * - matricula, nombresocio, fechaemision, fechaexpiracion (datos de socio)
   * - catalogoIds[] (opcional, array de IDs de empresas)
   * - logo (opcional, archivo de imagen)
   */
  create: async (data: FormData): Promise<SocioResponseDTO> => {
    const response = await apiClient.post<SocioResponseDTO>('/api/partners', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Actualizar socio existente
   */
  update: async (id: number, data: FormData): Promise<SocioResponseDTO> => {
    const response = await apiClient.put<SocioResponseDTO>(`/api/partners/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Cambiar estado del socio (activar/desactivar)
   */
  changeStatus: async (id: number, estado: number): Promise<SocioResponseDTO> => {
    const response = await apiClient.patch<SocioResponseDTO>(`/api/partners/${id}/status`, null, {
      params: { estado },
    });
    return response.data;
  },

  /**
   * Actualizar catálogos asociados al socio
   */
  updateCatalogs: async (id: number, catalogoIds: number[]): Promise<SocioResponseDTO> => {
    const response = await apiClient.patch<SocioResponseDTO>(
      `/api/partners/${id}/catalogs`,
      { catalogIds: catalogoIds }
    );
    return response.data;
  },

  /**
   * Renovar código QR del socio
   */
  renewQR: async (id: number): Promise<SocioResponseDTO> => {
    const response = await apiClient.post<SocioResponseDTO>(`/api/partners/${id}/qr/renew`);
    return response.data;
  },

  /**
   * Crear usuario para un socio
   */
  createUsuario: async (data: CreateUsuarioDTO) => {
    const response = await apiClient.post('/api/usuarios', data);
    return response.data;
  },

  /**
   * Cambiar estado del usuario del socio
   */
  changeUsuarioStatus: async (usuarioId: number, estado: number) => {
    const response = await apiClient.patch(`/api/usuarios/${usuarioId}/status`, null, {
      params: { estado },
    });
    return response.data;
  },
};

export default socioService;
