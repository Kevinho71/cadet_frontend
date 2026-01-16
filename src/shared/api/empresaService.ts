// ============================================================================
// SERVICIO DE EMPRESAS (CATÁLOGOS)
// ============================================================================

import apiClient from './client';

export interface EmpresaResponseDTO {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  direccion: string;
  telefono: string;
  email: string;
  sitioWeb: string;
  logoUrl: string;
  imagenPrincipalUrl: string;
  descuento: number;
  terminosCondiciones: string;
  latitud: number;
  longitud: number;
  estado: number;
  socios: Array<{
    id: number;
    numeroDocumento: string;
    persona: {
      nombre: string;
      email: string;
    };
  }>;
}

export interface EmpresaDTO {
  nombre: string;
  descripcion: string;
  categoria: string;
  direccion: string;
  telefono: string;
  email: string;
  sitioWeb: string;
  descuento: number;
  terminosCondiciones: string;
  latitud: number;
  longitud: number;
}

export const empresaService = {
  /**
   * Obtener todas las empresas
   */
  getAll: async (): Promise<EmpresaResponseDTO[]> => {
    const response = await apiClient.get<EmpresaResponseDTO[]>('/api/catalogos');
    return response.data;
  },

  /**
   * Obtener empresa por ID
   */
  getById: async (id: number): Promise<EmpresaResponseDTO> => {
    const response = await apiClient.get<EmpresaResponseDTO>(`/api/catalogos/${id}`);
    return response.data;
  },

  /**
   * Crear nueva empresa
   */
  create: async (data: EmpresaDTO, logo?: File, imagenPrincipal?: File): Promise<EmpresaResponseDTO> => {
    const formData = new FormData();
    
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    if (logo) {
      formData.append('logo', logo);
    }
    if (imagenPrincipal) {
      formData.append('imagenPrincipal', imagenPrincipal);
    }

    const response = await apiClient.post<EmpresaResponseDTO>('/api/catalogos', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Actualizar empresa existente
   */
  update: async (
    id: number,
    data: EmpresaDTO,
    logo?: File,
    imagenPrincipal?: File
  ): Promise<EmpresaResponseDTO> => {
    const formData = new FormData();
    
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    if (logo) {
      formData.append('logo', logo);
    }
    if (imagenPrincipal) {
      formData.append('imagenPrincipal', imagenPrincipal);
    }

    const response = await apiClient.put<EmpresaResponseDTO>(`/api/catalogos/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Cambiar estado de la empresa
   */
  changeStatus: async (id: number, estado: number): Promise<EmpresaResponseDTO> => {
    const response = await apiClient.patch<EmpresaResponseDTO>(
      `/api/catalogos/${id}/status`,
      null,
      {
        params: { estado },
      }
    );
    return response.data;
  },

  /**
   * Obtener URL de logo
   */
  getLogoUrl: (filename: string): string => {
    return `/api/catalogos/logo/${filename}`;
  },

  /**
   * Obtener URL de imagen principal
   */
  getImagenUrl: (filename: string): string => {
    return `/api/catalogos/imagenes/${filename}`;
  },
};

export default empresaService;
