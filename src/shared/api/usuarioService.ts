// ============================================================================
// SERVICIO DE USUARIOS
// ============================================================================

import apiClient from './client';

export interface RolResponseDTO {
  id: number;
  nombre: string;
  estado: number;
}

export interface UsuarioResponseDTO {
  id: number;
  username: string;
  estado: number;
  personaId: number;
  personaCi: string;
  personaNombre: string;
  personaEmail: string;
  roles: RolResponseDTO[];
}

export interface UsuarioDTO {
  username: string;
  password?: string;
  estado: number;
  personaId: number;
  roleIds: number[];
}

export const usuarioService = {
  /**
   * Actualizar usuario existente
   * PUT /api/usuarios/{id}
   */
  update: async (id: number, data: UsuarioDTO): Promise<UsuarioResponseDTO> => {
    const response = await apiClient.put<UsuarioResponseDTO>(`/api/usuarios/${id}`, data);
    return response.data;
  },

  /**
   * Cambiar estado de usuario (activar/desactivar)
   * PATCH /api/usuarios/{id}/status
   */
  changeStatus: async (id: number): Promise<UsuarioResponseDTO> => {
    const response = await apiClient.patch<UsuarioResponseDTO>(`/api/usuarios/${id}/status`);
    return response.data;
  },
};
