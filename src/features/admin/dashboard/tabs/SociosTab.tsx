import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/pagination';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Label } from '@/components/ui/label';
import { socioService, type SocioResponseDTO } from '@/shared/api/socioService';
import { usuarioService } from '@/shared/api/usuarioService';
import { catalogoService } from '@/shared/api/catalogoService';
import { type CatalogoResponseDTO } from '@/shared/types/api.types';
import { 
  Search, 
  UserPlus, 
  Power, 
  Building2,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Upload,
  Save,
  RotateCcw,
  User,
  Key,
  CreditCard
} from 'lucide-react';

export function SociosTab() {
  const [allSocios, setAllSocios] = useState<SocioResponseDTO[]>([]);
  const [filteredSocios, setFilteredSocios] = useState<SocioResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 10;

  // Diálogos
  const [showCreateUserDialog, setShowCreateUserDialog] = useState(false);
  const [showEmpresasDialog, setShowEmpresasDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showAddEmpresaDialog, setShowAddEmpresaDialog] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedSocio, setSelectedSocio] = useState<SocioResponseDTO | null>(null);
  const [availableEmpresas, setAvailableEmpresas] = useState<CatalogoResponseDTO[]>([]);
  const [selectedEmpresaIds, setSelectedEmpresaIds] = useState<number[]>([]);

  // Form data para crear nuevo socio
  const [createCi, setCreateCi] = useState('');
  const [createNombreCompleto, setCreateNombreCompleto] = useState('');
  const [createEmail, setCreateEmail] = useState('');
  const [createCelular, setCreateCelular] = useState('');
  const [createMatricula, setCreateMatricula] = useState('');
  const [createNombreSocio, setCreateNombreSocio] = useState('');
  const [createFechaEmision, setCreateFechaEmision] = useState('');
  const [createFechaExpiracion, setCreateFechaExpiracion] = useState('');
  const [createCatalogoIds, setCreateCatalogoIds] = useState<number[]>([]);
  const [createLogo, setCreateLogo] = useState<File | null>(null);
  const createLogoInputRef = useRef<HTMLInputElement>(null);
  
  // Form data para crear usuario
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Form data para editar socio
  const [editFechaExpiracion, setEditFechaExpiracion] = useState('');
  const [editEstado, setEditEstado] = useState(1);
  const [editMatricula, setEditMatricula] = useState('');
  const [editNombreSocio, setEditNombreSocio] = useState('');
  const [editPersonaNombre, setEditPersonaNombre] = useState('');
  const [editPersonaEmail, setEditPersonaEmail] = useState('');
  const [editPersonaCelular, setEditPersonaCelular] = useState('');
  const [editLejendario, setEditLejendario] = useState(0);
  const [editFechaEmision, setEditFechaEmision] = useState('');
  const [editUsuarioUsername, setEditUsuarioUsername] = useState('');
  const [editUsuarioPassword, setEditUsuarioPassword] = useState('');
  const [editUsuarioEstado, setEditUsuarioEstado] = useState(1);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);

  // Ref para input de archivo
  const logoInputRef = useRef<HTMLInputElement>(null);

  // Prevenir doble llamada en React StrictMode
  const hasFetched = useRef(false);

  const loadSocios = async () => {
    try {
      setLoading(true);
      const data = await socioService.getAll();
      setAllSocios(data);
      setFilteredSocios(data);
    } catch (error) {
      console.error('Error al cargar socios:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableEmpresas = async () => {
    try {
      const empresas = await catalogoService.getAll();
      setAvailableEmpresas(empresas.filter(e => e.estado === 1)); // Solo activas
    } catch (error) {
      console.error('Error al cargar empresas:', error);
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      loadSocios();
    }
  }, []);

  // Filtrar socios cuando cambia el término de búsqueda
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredSocios(allSocios);
      setCurrentPage(0);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = allSocios.filter(socio =>
      socio.personaNombre.toLowerCase().includes(term) ||
      socio.personaCi.toLowerCase().includes(term) ||
      socio.personaEmail.toLowerCase().includes(term) ||
      socio.nrodocumento.toLowerCase().includes(term)
    );
    setFilteredSocios(filtered);
    setCurrentPage(0);
  }, [searchTerm, allSocios]);

  const handleSearch = () => {
    setCurrentPage(0);
  };

  const handleCreateUsuario = async () => {
    if (!selectedSocio) return;
    
    try {
      await socioService.createUsuario({
        username: newUsername,
        password: newPassword,
        estado: 1, // Estado activo por defecto
        personaId: selectedSocio.personaId,
        roleIds: [2], // ROLE_SOCIO
      });
      
      setShowCreateUserDialog(false);
      setNewUsername('');
      setNewPassword('');
      setSelectedSocio(null);
      hasFetched.current = false;
      loadSocios();
    } catch (error) {
      console.error('Error al crear usuario:', error);
      alert('Error al crear usuario');
    }
  };

  const handleToggleUsuario = async (socio: SocioResponseDTO) => {
    if (!socio.usuario) return;
    
    try {
      await usuarioService.changeStatus(socio.usuario.id);
      hasFetched.current = false;
      loadSocios();
    } catch (error) {
      console.error('Error al cambiar estado de usuario:', error);
      alert('Error al cambiar estado de usuario');
    }
  };

  const handleShowEmpresas = (socio: SocioResponseDTO) => {
    setSelectedSocio(socio);
    setShowEmpresasDialog(true);
  };

  const openCreateDialog = async () => {
    // Resetear formulario
    setCreateCi('');
    setCreateNombreCompleto('');
    setCreateEmail('');
    setCreateCelular('');
    setCreateMatricula('');
    setCreateNombreSocio('');
    setCreateFechaEmision('');
    setCreateFechaExpiracion('');
    setCreateCatalogoIds([]);
    setCreateLogo(null);
    
    // Cargar empresas disponibles
    await loadAvailableEmpresas();
    
    setShowCreateDialog(true);
  };

  const openEditDialog = (socio: SocioResponseDTO) => {
    setSelectedSocio(socio);
    setEditFechaExpiracion(socio.fechaexpiracion);
    setEditEstado(socio.estado);
    setEditMatricula(socio.matricula);
    setEditNombreSocio(socio.nombresocio);
    setEditPersonaNombre(socio.personaNombre);
    setEditPersonaEmail(socio.personaEmail);
    // Convertir celular a string (puede venir como número o string del backend)
    const celular = socio.personaCelular 
      ? (typeof socio.personaCelular === 'number' ? socio.personaCelular.toString() : socio.personaCelular)
      : (socio.celular ? socio.celular.toString() : '');
    setEditPersonaCelular(celular);
    setEditLejendario(socio.lejendario || 0);
    setEditFechaEmision(socio.fechaemision);
    setEditUsuarioUsername(socio.usuario?.username || '');
    setEditUsuarioPassword('');
    setEditUsuarioEstado(socio.usuario?.estado || 1);
    setShowEditDialog(true);
  };

  const handleUpdateUsuario = async () => {
    if (!selectedSocio?.usuario) return;
    
    try {
      const roleIds = selectedSocio.usuario.roles.map(role => {
        if (role === 'ROLE_ADMIN') return 1;
        if (role === 'ROLE_SOCIO') return 2;
        return 2; 
      });

      const updateData = {
        username: editUsuarioUsername,
        estado: editUsuarioEstado,
        personaId: selectedSocio.personaId,
        roleIds: roleIds,
        ...(editUsuarioPassword && { password: editUsuarioPassword })
      };

      await usuarioService.update(selectedSocio.usuario.id, updateData);
      alert('¡Usuario actualizado exitosamente!');
      hasFetched.current = false;
      await loadSocios();
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      alert('Error al actualizar usuario');
    }
  };

  const handleCreateSocio = async () => {
    if (!createCi || !createNombreCompleto || !createEmail || !createMatricula || !createNombreSocio || !createFechaEmision || !createFechaExpiracion) {
      alert('⚠️ Por favor completa todos los campos requeridos');
      return;
    }
    
    try {
      const formData = new FormData();
      
      // Datos de persona
      formData.append('ci', createCi);
      formData.append('nombrecompleto', createNombreCompleto);
      formData.append('email', createEmail);
      formData.append('celular', createCelular || '0');
      
      // Datos de socio
      formData.append('matricula', createMatricula);
      formData.append('nombresocio', createNombreSocio);
      formData.append('fechaemision', createFechaEmision);
      formData.append('fechaexpiracion', createFechaExpiracion);
      
      // Empresas asociadas (opcional)
      if (createCatalogoIds.length > 0) {
        createCatalogoIds.forEach(id => formData.append('catalogoIds', id.toString()));
      }
      
      // Logo (opcional)
      if (createLogo) {
        formData.append('logo', createLogo);
      }
      
      await socioService.create(formData);
      alert('✅ Socio creado exitosamente');
      hasFetched.current = false;
      await loadSocios();
      setShowCreateDialog(false);
    } catch (error) {
      console.error('Error al crear socio:', error);
      alert('❌ Error al crear el socio');
    }
  };

  const handleUpdateBasicInfo = async () => {
    if (!selectedSocio) return;
    
    try {
      const formData = new FormData();
      formData.append('ci', selectedSocio.personaCi);
      formData.append('nombrecompleto', editPersonaNombre);
      formData.append('email', editPersonaEmail);
      formData.append('celular', editPersonaCelular || '0');
      formData.append('matricula', editMatricula);
      formData.append('nombresocio', editNombreSocio);
      formData.append('fechaemision', editFechaEmision);
      formData.append('fechaexpiracion', editFechaExpiracion);
      formData.append('lejendario', editLejendario.toString());
      formData.append('profesionId', '1'); // Ajusta según tu lógica
      formData.append('institucionId', '1'); // Ajusta según tu lógica
      
      await socioService.update(selectedSocio.id, formData);
      alert('✅ Información actualizada exitosamente');
      hasFetched.current = false;
      await loadSocios();
      setShowEditDialog(false);
    } catch (error) {
      console.error('Error al actualizar socio:', error);
      alert('❌ Error al actualizar la información');
    }
  };

  const handleChangeEstadoSocio = async () => {
    if (!selectedSocio) return;
    
    try {
      const nuevoEstado = editEstado === 1 ? 0 : 1;
      await socioService.changeStatus(selectedSocio.id, nuevoEstado);
      setEditEstado(nuevoEstado);
      alert(`✅ Estado cambiado a ${nuevoEstado === 1 ? 'Activo' : 'Inactivo'}`);
      hasFetched.current = false;
      await loadSocios();
    } catch (error) {
      console.error('Error al cambiar estado:', error);
      alert('❌ Error al cambiar el estado');
    }
  };

  const openAddEmpresaDialog = async () => {
    if (!selectedSocio) return;
    
    console.log('Abriendo diálogo de empresas...');
    
    // Cargar empresas disponibles
    await loadAvailableEmpresas();
    
    console.log('Empresas disponibles:', availableEmpresas);
    
    // Marcar las empresas ya asociadas (manejar null/undefined)
    const currentEmpresaIds = (selectedSocio.empresas || []).map(e => e.id);
    setSelectedEmpresaIds(currentEmpresaIds);
    
    console.log('Empresas actuales del socio:', currentEmpresaIds);
    
    setShowAddEmpresaDialog(true);
  };

  const handleToggleEmpresa = (empresaId: number) => {
    setSelectedEmpresaIds(prev => {
      if (prev.includes(empresaId)) {
        return prev.filter(id => id !== empresaId);
      } else {
        return [...prev, empresaId];
      }
    });
  };

  const handleSaveEmpresas = async () => {
    if (!selectedSocio) return;
    
    try {
      await socioService.updateCatalogs(selectedSocio.id, selectedEmpresaIds);
      alert('✅ Empresas actualizadas exitosamente');
      setShowAddEmpresaDialog(false);
      hasFetched.current = false;
      await loadSocios();
      
      // Actualizar el socio seleccionado con datos frescos del listado completo
      const allSociosUpdated = await socioService.getAll();
      const updatedSocio = allSociosUpdated.find(s => s.id === selectedSocio.id);
      if (updatedSocio) {
        setSelectedSocio(updatedSocio);
      }
    } catch (error) {
      console.error('Error al actualizar empresas:', error);
      alert('❌ Error al actualizar empresas');
    }
  };

  const handleRemoveEmpresa = async (empresaId: number) => {
    if (!selectedSocio) return;
    if (!confirm('¿Estás seguro de desvincular esta empresa?')) return;
    
    try {
      const updatedIds = (selectedSocio.empresas || [])
        .filter(e => e.id !== empresaId)
        .map(e => e.id);
      
      await socioService.updateCatalogs(selectedSocio.id, updatedIds);
      alert('✅ Empresa desvinculada exitosamente');
      hasFetched.current = false;
      await loadSocios();
      
      // Actualizar el socio seleccionado con datos frescos del listado para re-renderizar
      const allSociosUpdated = await socioService.getAll();
      const updatedSocio = allSociosUpdated.find(s => s.id === selectedSocio.id);
      if (updatedSocio) {
        setSelectedSocio(updatedSocio);
      }
    } catch (error) {
      console.error('Error al desvincular empresa:', error);
      alert('❌ Error al desvincular la empresa');
    }
  };

  const handleUpdateLogo = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedSocio) return;
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      const celular = selectedSocio.personaCelular 
        ? (typeof selectedSocio.personaCelular === 'number' ? selectedSocio.personaCelular.toString() : selectedSocio.personaCelular)
        : (selectedSocio.celular ? selectedSocio.celular.toString() : '0');
      
      formData.append('ci', selectedSocio.personaCi);
      formData.append('nombrecompleto', selectedSocio.personaNombre);
      formData.append('email', selectedSocio.personaEmail);
      formData.append('celular', celular);
      formData.append('matricula', selectedSocio.matricula);
      formData.append('nombresocio', selectedSocio.nombresocio);
      formData.append('fechaemision', selectedSocio.fechaemision);
      formData.append('fechaexpiracion', selectedSocio.fechaexpiracion);
      formData.append('lejendario', (selectedSocio.lejendario || 0).toString());
      formData.append('profesionId', '1');
      formData.append('institucionId', '1');
      formData.append('logo', file); // Agregar el archivo
      
      await socioService.update(selectedSocio.id, formData);
      alert('✅ Logo actualizado exitosamente');
      hasFetched.current = false;
      await loadSocios();
      
      // Limpiar el input
      if (logoInputRef.current) {
        logoInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error al actualizar logo:', error);
      alert('❌ Error al actualizar el logo');
    }
  };

  // Paginación
  const totalPages = Math.ceil(filteredSocios.length / pageSize);
  const startIndex = currentPage * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedSocios = filteredSocios.slice(startIndex, endIndex);

  const getPageNumbers = () => {
    const pages: (number | 'ellipsis')[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 2) {
        for (let i = 0; i < 3; i++) pages.push(i);
        pages.push('ellipsis');
        pages.push(totalPages - 1);
      } else if (currentPage >= totalPages - 3) {
        pages.push(0);
        pages.push('ellipsis');
        for (let i = totalPages - 3; i < totalPages; i++) pages.push(i);
      } else {
        pages.push(0);
        pages.push('ellipsis');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('ellipsis');
        pages.push(totalPages - 1);
      }
    }
    return pages;
  };

  return (
    <div className="space-y-6">
      {/* Barra de búsqueda y Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative flex-1 w-full max-w-lg">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar por nombre, CI, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-10 h-10 border-gray-200 focus:ring-slate-900"
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 font-medium">
            {filteredSocios.length} socios encontrados
          </span>
          <Button onClick={openCreateDialog} className="bg-slate-900 hover:bg-slate-800 text-white">
            <UserPlus className="w-4 h-4 mr-2" />
            Nuevo Socio
          </Button>
        </div>
      </div>

      {/* Tabla */}
      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="w-[80px] font-semibold text-gray-700">ID</TableHead>
              <TableHead className="font-semibold text-gray-700">Nombre Completo</TableHead>
              <TableHead className="font-semibold text-gray-700">CI</TableHead>
              <TableHead className="font-semibold text-gray-700">Email</TableHead>
              <TableHead className="font-semibold text-gray-700">Profesión</TableHead>
              <TableHead className="font-semibold text-gray-700">Usuario</TableHead>
              <TableHead className="font-semibold text-gray-700">Estado</TableHead>
              <TableHead className="text-right font-semibold text-gray-700">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                  Cargando información...
                </TableCell>
              </TableRow>
            ) : paginatedSocios.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                  No se encontraron resultados
                </TableCell>
              </TableRow>
            ) : (
              paginatedSocios.map((socio) => (
                <TableRow key={socio.id} className="hover:bg-gray-50 transition-colors">
                  <TableCell className="font-medium text-gray-500">{socio.id}</TableCell>
                  <TableCell className="font-medium text-gray-900">{socio.personaNombre}</TableCell>
                  <TableCell className="text-gray-600">{socio.personaCi}</TableCell>
                  <TableCell className="text-gray-600 max-w-[150px] truncate" title={socio.personaEmail}>{socio.personaEmail}</TableCell>
                  <TableCell className="text-gray-600 max-w-[150px] truncate">{socio.profesion}</TableCell>
                  <TableCell>
                    {socio.usuario ? (
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-gray-700">{socio.usuario.username}</span>
                        <Badge variant={socio.usuario.estado === 1 ? "default" : "secondary"} className="w-fit text-[10px] h-5 px-1.5">
                          {socio.usuario.estado === 1 ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </div>
                    ) : (
                      <Badge variant="outline" className="text-gray-400 border-gray-200">Sin usuario</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={socio.estado === 1 ? "default" : "secondary"} className={socio.estado === 1 ? "bg-emerald-600 hover:bg-emerald-700" : ""}>
                      {socio.estado === 1 ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-slate-900" onClick={() => openEditDialog(socio)} title="Editar socio">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-slate-900" onClick={() => handleShowEmpresas(socio)} title="Ver empresas">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <Pagination className="justify-end">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious onClick={() => currentPage > 0 && setCurrentPage(currentPage - 1)} className={currentPage === 0 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} />
            </PaginationItem>
            {getPageNumbers().map((page, index) => (
              <PaginationItem key={index}>
                {page === 'ellipsis' ? <PaginationEllipsis /> : (
                  <PaginationLink onClick={() => setCurrentPage(page)} isActive={currentPage === page} className="cursor-pointer">
                    {page + 1}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext onClick={() => currentPage < totalPages - 1 && setCurrentPage(currentPage + 1)} className={currentPage === totalPages - 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* ----------------------------------------------
        DIALOG: CREAR USUARIO (Refactorizado limpio)
        ----------------------------------------------
      */}
      <Dialog open={showCreateUserDialog} onOpenChange={setShowCreateUserDialog}>
        <DialogContent className="sm:max-w-4xl bg-white p-0 gap-0 overflow-hidden">
          <DialogHeader className="p-6 border-b bg-gray-50/50">
            <DialogTitle className="text-xl font-bold text-gray-900">Crear Credenciales de Acceso</DialogTitle>
            <DialogDescription>
              Configura el acceso al sistema para {selectedSocio?.personaNombre}
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Columna Izquierda: Info */}
            <div className="p-6 bg-gray-50/50 border-r space-y-6">
                <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <User className="w-4 h-4" /> Socio Seleccionado
                    </h4>
                    <div className="bg-white p-4 rounded-lg border shadow-sm space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label className="text-xs text-gray-500">Código</Label>
                                <p className="font-mono font-medium text-gray-900">{selectedSocio?.codigo}</p>
                            </div>
                            <div>
                                <Label className="text-xs text-gray-500">Matrícula</Label>
                                <p className="font-medium text-gray-900">{selectedSocio?.matricula}</p>
                            </div>
                            <div className="col-span-2">
                                <Label className="text-xs text-gray-500">Email</Label>
                                <p className="text-sm text-gray-900 truncate">{selectedSocio?.personaEmail}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <Key className="w-4 h-4" /> Permisos
                    </h4>
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                        <div className="flex items-center gap-3">
                            <Badge variant="outline" className="bg-slate-100 text-slate-700 border-slate-200 px-3 py-1">
                                ROLE_SOCIO
                            </Badge>
                            <p className="text-xs text-gray-500">Asignado por defecto.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Columna Derecha: Formulario */}
            <div className="p-6 space-y-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="username">Username <span className="text-red-500">*</span></Label>
                        <Input
                            id="username"
                            value={newUsername}
                            onChange={(e) => setNewUsername(e.target.value)}
                            placeholder="Ej: j.perez"
                            className="h-11"
                        />
                        <p className="text-xs text-gray-500">Debe ser único en el sistema.</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña <span className="text-red-500">*</span></Label>
                        <Input
                            id="password"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="••••••••"
                            className="h-11"
                        />
                        <p className="text-xs text-gray-500">Mínimo 6 caracteres.</p>
                    </div>
                </div>

                <div className="pt-4">
                    <Button 
                        onClick={handleCreateUsuario} 
                        className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-medium shadow-sm"
                        disabled={!newUsername || !newPassword}
                    >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Crear Usuario
                    </Button>
                </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ----------------------------------------------
        SHEET: EDITAR SOCIO (Refactorizado limpio)
        ----------------------------------------------
      */}
      <Sheet open={showEditDialog} onOpenChange={setShowEditDialog}>
        <SheetContent className="w-full sm:max-w-[900px] p-0 border-l shadow-2xl">
            <div className="flex flex-col h-full bg-white">
              
              {/* Header */}
              <SheetHeader className="p-6 pb-4 border-b bg-gray-50/50 shrink-0 text-left">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-white border flex items-center justify-center text-slate-700 font-bold text-xl shadow-sm">
                      {selectedSocio?.personaNombre?.charAt(0) || "S"}
                    </div>
                    <div>
                      <SheetTitle className="text-xl font-bold text-gray-900">
                          {selectedSocio?.personaNombre}
                      </SheetTitle>
                      <SheetDescription className="flex items-center gap-2 text-sm mt-1">
                          <span className="font-mono text-gray-600 bg-gray-100 px-1.5 rounded">ID: {selectedSocio?.id}</span>
                          <span className="text-gray-300">|</span>
                          <span>{selectedSocio?.personaEmail}</span>
                      </SheetDescription>
                    </div>
                </div>
              </SheetHeader>

              {/* Tabs */}
              <Tabs defaultValue="basica" className="flex-1 flex flex-col overflow-hidden">
                <div className="px-6 border-b shrink-0 bg-white">
                  <TabsList className="w-full justify-start h-auto p-0 bg-transparent gap-8">
                    {["basica", "usuario", "empresas", "imagenes"].map(tab => (
                        <TabsTrigger 
                            key={tab} 
                            value={tab} 
                            className="rounded-none border-b-2 border-transparent px-0 py-4 text-sm font-medium text-gray-500 data-[state=active]:border-slate-900 data-[state=active]:text-slate-900 data-[state=active]:shadow-none hover:text-gray-800 transition-colors capitalize"
                        >
                            {tab === "basica" ? "Información Básica" : tab}
                        </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto bg-gray-50/50">
                  <div className="p-6 pb-20 max-w-5xl mx-auto space-y-6">
                    
                    {/* --- TAB BASICA --- */}
                    <TabsContent value="basica" className="mt-0 space-y-6">
                      
                      {/* Sección Credencial */}
                      <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                        <h3 className="font-semibold text-base text-gray-900 flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-slate-500" />
                          Datos de Credencial
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Código</Label>
                            <Input value={selectedSocio?.codigo || ''} disabled className="bg-gray-50 font-mono" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Matrícula</Label>
                            <Input value={editMatricula} onChange={(e) => setEditMatricula(e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Nombre Credencial</Label>
                            <Input value={editNombreSocio} onChange={(e) => setEditNombreSocio(e.target.value)} />
                          </div>
                        </div>
                      </div>

                      {/* Sección Estado */}
                      <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                        <h3 className="font-semibold text-base text-gray-900 flex items-center gap-2">
                          <RotateCcw className="w-4 h-4 text-slate-500" />
                          Vigencia y Estado
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Emisión</Label>
                            <Input type="date" value={editFechaEmision} onChange={(e) => setEditFechaEmision(e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Expiración</Label>
                            <Input type="date" value={editFechaExpiracion} onChange={(e) => setEditFechaExpiracion(e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Estado</Label>
                            <select
                              value={editEstado}
                              onChange={(e) => setEditEstado(Number(e.target.value))}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                              <option value={1}>Activo</option>
                              <option value={0}>Inactivo</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Sección Personal */}
                      <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                        <h3 className="font-semibold text-base text-gray-900 flex items-center gap-2">
                          <User className="w-4 h-4 text-slate-500" />
                          Información Personal
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Nombre Completo</Label>
                            <Input value={editPersonaNombre} onChange={(e) => setEditPersonaNombre(e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Email</Label>
                            <Input type="email" value={editPersonaEmail} onChange={(e) => setEditPersonaEmail(e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Celular</Label>
                            <Input type="tel" value={editPersonaCelular} onChange={(e) => setEditPersonaCelular(e.target.value)} placeholder="Ej: 76543210" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-medium text-gray-500 uppercase">Lejendario</Label>
                            <select
                              value={editLejendario}
                              onChange={(e) => setEditLejendario(Number(e.target.value))}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                              <option value={0}>No</option>
                              <option value={1}>Sí</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Botón Guardar - Fixed Style */}
                      <div className="flex justify-end gap-3 pt-4">
                        <Button 
                          variant="outline" 
                          className={`min-w-[150px] ${
                            editEstado === 1 
                              ? 'text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200' 
                              : 'text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200'
                          }`}
                          onClick={handleChangeEstadoSocio}
                        >
                          <Power className="w-4 h-4 mr-2" />
                          {editEstado === 1 ? 'Desactivar Socio' : 'Activar Socio'}
                        </Button>
                        <Button className="bg-slate-900 hover:bg-slate-800 text-white min-w-[150px] shadow-sm" onClick={handleUpdateBasicInfo}>
                          <Save className="w-4 h-4 mr-2" />
                          Guardar Cambios
                        </Button>
                      </div>
                    </TabsContent>

                    {/* --- TAB USUARIO --- */}
                    <TabsContent value="usuario" className="mt-0 space-y-6">
                      {selectedSocio?.usuario ? (
                        <>
                          <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-lg text-blue-900">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-md"><User className="w-5 h-5 text-blue-600"/></div>
                                <div>
                                    <p className="font-semibold text-sm">Usuario Activo</p>
                                    <p className="text-xs opacity-80">Este socio tiene acceso al sistema.</p>
                                </div>
                            </div>
                            <Badge className="bg-white text-blue-700 hover:bg-white border-blue-200">ID: {selectedSocio.usuario.id}</Badge>
                          </div>
                          
                          <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                              <h3 className="font-semibold text-base text-gray-900">Credenciales</h3>
                              <div className="grid grid-cols-1 gap-5">
                                <div className="space-y-2">
                                  <Label>Username</Label>
                                  <Input value={editUsuarioUsername} onChange={(e) => setEditUsuarioUsername(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                  <Label>Contraseña Actual</Label>
                                  <div className="relative">
                                    <Input 
                                      type={showCurrentPassword ? "text" : "password"}
                                      value="********" 
                                      disabled 
                                      className="bg-gray-50 pr-10"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                      {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                  </div>
                                  <p className="text-xs text-gray-500">La contraseña está encriptada por seguridad.</p>
                                </div>
                                <div className="space-y-2">
                                  <Label>Nueva Contraseña</Label>
                                  <Input 
                                    type="password" 
                                    placeholder="Escribe la nueva contraseña" 
                                    value={editUsuarioPassword} 
                                    onChange={(e) => setEditUsuarioPassword(e.target.value)} 
                                  />
                                  <p className="text-xs text-gray-500">Dejar vacío para mantener la contraseña actual.</p>
                                </div>
                              </div>
                          </div>

                          <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                              <h3 className="font-semibold text-base text-gray-900">Estado</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <Label>Acceso al Sistema</Label>
                                    <select
                                        value={editUsuarioEstado}
                                        onChange={(e) => setEditUsuarioEstado(Number(e.target.value))}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                    >
                                        <option value={1}>Permitido (Activo)</option>
                                        <option value={0}>Bloqueado (Inactivo)</option>
                                    </select>
                                </div>
                              </div>
                          </div>
                          
                          <div className="flex justify-end gap-3 pt-4 border-t">
                            <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200" onClick={() => handleToggleUsuario(selectedSocio)}>
                              <Power className="w-4 h-4 mr-2" />
                              {selectedSocio.usuario.estado === 1 ? 'Desactivar Acceso' : 'Activar Acceso'}
                            </Button>
                            <Button className="bg-slate-900 hover:bg-slate-800 text-white min-w-[150px]" onClick={handleUpdateUsuario}>
                              <Save className="w-4 h-4 mr-2" />
                              Actualizar Usuario
                            </Button>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-12 px-4 border-2 border-dashed rounded-xl bg-gray-50">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border shadow-sm">
                                <UserPlus className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">Sin usuario asociado</h3>
                            <p className="text-gray-500 max-w-sm mx-auto mt-2 mb-6">
                                Este socio no tiene credenciales para acceder al sistema. Crea un usuario para permitirle el ingreso.
                            </p>
                            <Button onClick={() => setShowCreateUserDialog(true)} className="bg-slate-900 hover:bg-slate-800 text-white min-w-[150px] shadow-sm">
                                Crear Usuario Ahora
                            </Button>
                        </div>
                      )}
                    </TabsContent>

                    {/* --- TAB EMPRESAS --- */}
                    <TabsContent value="empresas" className="mt-0 space-y-4">
                      {selectedSocio?.empresas && selectedSocio.empresas.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                          {selectedSocio.empresas.map((empresa) => (
                            <div key={empresa.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border rounded-xl bg-white shadow-sm hover:border-blue-200 transition-colors gap-4">
                              <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                                    <Building2 className="w-6 h-6 text-gray-500" />
                                </div>
                                <div>
                                  <h4 className="font-bold text-gray-900">{empresa.nombre}</h4>
                                  <p className="text-sm text-gray-500">NIT: {empresa.nit}</p>
                                  <div className="flex gap-2 mt-2">
                                    <Badge variant="secondary" className="bg-gray-100 text-gray-700">{empresa.tipo || 'Sin tipo'}</Badge>
                                    <Badge variant={empresa.estado === 1 ? "default" : "destructive"} className={empresa.estado === 1 ? "bg-emerald-600" : ""}>
                                      {empresa.estado === 1 ? 'Activa' : 'Inactiva'}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50 self-end sm:self-center" onClick={() => handleRemoveEmpresa(empresa.id)}>
                                <Trash2 className="w-4 h-4" /> <span className="sm:hidden ml-2">Desvincular</span>
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 border-2 border-dashed rounded-xl bg-gray-50 text-gray-500">
                          <Building2 className="w-12 h-12 mx-auto opacity-20 mb-2"/>
                          <p>No tiene empresas asociadas</p>
                        </div>
                      )}
                      <Button className="w-full py-6 border-dashed border-2 bg-transparent text-gray-600 hover:bg-gray-50 hover:border-slate-400 hover:text-slate-800 transition-all" variant="outline" onClick={openAddEmpresaDialog}>
                        <Building2 className="w-5 h-5 mr-2" />
                        Vincular Nueva Empresa
                      </Button>
                    </TabsContent>

                    {/* --- TAB IMAGENES --- */}
                    <TabsContent value="imagenes" className="mt-0 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3 p-5 border rounded-xl bg-white shadow-sm flex flex-col">
                          <Label className="text-sm font-semibold text-gray-900">Logo Institucional</Label>
                          <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center min-h-[200px] p-4">
                            {selectedSocio?.imagen ? (
                              <img src={`http://localhost:8080/api/partners/logo/${selectedSocio.imagen}`} className="max-h-40 object-contain" alt="Logo" />
                            ) : (
                              <span className="text-gray-400 text-sm">Sin imagen cargada</span>
                            )}
                          </div>
                          <input 
                            ref={logoInputRef}
                            type="file" 
                            accept="image/*" 
                            onChange={handleUpdateLogo}
                            className="hidden"
                          />
                          <Button 
                            variant="outline" 
                            className="w-full mt-auto" 
                            onClick={() => logoInputRef.current?.click()}
                          >
                            <Upload className="w-4 h-4 mr-2" /> Actualizar Logo
                          </Button>
                        </div>

                        <div className="space-y-3 p-5 border rounded-xl bg-white shadow-sm flex flex-col">
                          <Label className="text-sm font-semibold text-gray-900">Credencial QR</Label>
                          <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center min-h-[200px] p-4">
                             <img 
                                src={`http://localhost:8080/api/partners/qr/QR - ${selectedSocio?.personaCi}.png`} 
                                className="max-h-40 object-contain mix-blend-multiply" 
                                alt="QR"
                                onError={(e) => (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,...'} 
                             />
                          </div>
                          <Button className="bg-slate-900 hover:bg-slate-800 text-white min-w-[150px] shadow-sm" onClick={async () => {
                              // Logic renew QR
                              if(selectedSocio) {
                                  try {
                                      await socioService.renewQR(selectedSocio.id);
                                      alert('QR Renovado');
                                      hasFetched.current = false;
                                      loadSocios();
                                  } catch (e) { console.error(e) }
                              }
                          }}>
                            <RotateCcw className="w-4 h-4 mr-2" /> Regenerar Código
                          </Button>
                        </div>
                      </div>
                    </TabsContent>

                  </div>
                </div>
              </Tabs>
            </div>
        </SheetContent>
      </Sheet>

      {/* Diálogo: Ver Empresas (Simple list) */}
      <Dialog open={showEmpresasDialog} onOpenChange={setShowEmpresasDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Empresas Asociadas</DialogTitle>
            <DialogDescription>{selectedSocio?.personaNombre}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4 max-h-[60vh] overflow-y-auto">
            {selectedSocio?.empresas && selectedSocio.empresas.length > 0 ? (
              selectedSocio.empresas.map((empresa) => (
                <div key={empresa.id} className="p-4 border rounded-lg hover:bg-gray-50">
                  <h4 className="font-bold text-gray-900">{empresa.nombre}</h4>
                  <p className="text-sm text-gray-500">NIT: {empresa.nit}</p>
                  <div className="mt-2 flex gap-2">
                      <Badge variant="secondary" className="text-xs">{empresa.tipo}</Badge>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No hay empresas vinculadas.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Diálogo: Seleccionar Empresas */}
      <Dialog open={showAddEmpresaDialog} onOpenChange={setShowAddEmpresaDialog}>
        <DialogContent className="sm:max-w-3xl h-[80vh] flex flex-col p-0 gap-0 overflow-hidden bg-white">
          
          {/* Header Fijo */}
          <DialogHeader className="p-6 pb-4 border-b bg-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-gray-900">Vincular Empresas</DialogTitle>
                <DialogDescription className="text-gray-500 mt-1">
                  Selecciona las organizaciones para {selectedSocio?.personaNombre}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Cuerpo con Scroll Interno */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
            {availableEmpresas.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <Building2 className="w-12 h-12 mb-2 opacity-20" />
                <p>No hay empresas disponibles</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {availableEmpresas.map((empresa) => {
                  const isSelected = selectedEmpresaIds.includes(empresa.id);
                  return (
                    <div
                      key={empresa.id}
                      onClick={() => handleToggleEmpresa(empresa.id)}
                      className={`
                        group relative flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none
                        ${isSelected 
                          ? 'border-slate-900 bg-slate-50 shadow-sm' 
                          : 'border-white bg-white shadow-sm hover:border-slate-200 hover:shadow-md'
                        }
                      `}
                    >
                      {/* Indicador Visual de Checkbox (Reemplazo del nativo) */}
                      <div className={`
                        mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all
                        ${isSelected 
                          ? 'border-slate-900 bg-slate-900 text-white' 
                          : 'border-gray-300 bg-white group-hover:border-slate-400'
                        }
                      `}>
                        {isSelected && (
                          <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>

                      {/* Información de la Empresa */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className={`font-semibold text-base truncate ${isSelected ? 'text-slate-900' : 'text-gray-700'}`}>
                            {empresa.nombre}
                          </h4>
                          {empresa.tipo && (
                            <Badge variant="secondary" className="bg-gray-100 text-gray-600 border-gray-100 text-[10px] shrink-0 uppercase tracking-wider">
                              {empresa.tipo}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="font-mono text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200">
                            NIT: {empresa.nit}
                          </span>
                          {empresa.descripcion && (
                            <p className="text-sm text-gray-400 truncate max-w-[250px]">
                              {empresa.descripcion}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Fijo */}
          <div className="p-4 border-t bg-white shrink-0 flex items-center justify-between z-10">
            <div className="flex items-center gap-2 pl-2">
                <div className="h-2 w-2 rounded-full bg-slate-900 animate-pulse"></div>
                <p className="text-sm font-medium text-gray-600">
                {selectedEmpresaIds.length} {selectedEmpresaIds.length === 1 ? 'seleccionada' : 'seleccionadas'}
                </p>
            </div>
            
            <div className="flex gap-3">
              <Button variant="ghost" onClick={() => setShowAddEmpresaDialog(false)} className="text-gray-500 hover:text-gray-900">
                Cancelar
              </Button>
              <Button className="bg-slate-900 hover:bg-slate-800 text-white min-w-[140px] shadow-sm" onClick={handleSaveEmpresas}>
                <Save className="w-4 h-4 mr-2" />
                Guardar Selección
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Diálogo: Crear Nuevo Socio */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <UserPlus className="w-6 h-6" />
              Crear Nuevo Socio
            </DialogTitle>
            <DialogDescription>
              Completa la información del nuevo socio para registrarlo en el sistema
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="basica" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basica">
                <User className="w-4 h-4 mr-2" />
                Información Básica
              </TabsTrigger>
              <TabsTrigger value="empresas">
                <Building2 className="w-4 h-4 mr-2" />
                Empresas
              </TabsTrigger>
              <TabsTrigger value="imagen">
                <Upload className="w-4 h-4 mr-2" />
                Imagen
              </TabsTrigger>
            </TabsList>

            {/* Tab: Información Básica */}
            <TabsContent value="basica" className="space-y-6 py-6">
              {/* Datos de Credencial */}
              <div className="space-y-4 p-5 border rounded-xl bg-gradient-to-br from-slate-50 to-white">
                <h3 className="font-semibold text-base text-gray-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Datos de Credencial
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Código *</Label>
                    <Input 
                      value={createCi} 
                      onChange={(e) => setCreateCi(e.target.value)} 
                      placeholder="12345678"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Matrícula *</Label>
                    <Input 
                      value={createMatricula} 
                      onChange={(e) => setCreateMatricula(e.target.value)} 
                      placeholder="MAT-001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Nombre en Credencial *</Label>
                    <Input 
                      value={createNombreSocio} 
                      onChange={(e) => setCreateNombreSocio(e.target.value)} 
                      placeholder="Juan"
                    />
                  </div>
                </div>
              </div>

              {/* Vigencia y Estado */}
              <div className="space-y-4 p-5 border rounded-xl bg-gradient-to-br from-blue-50/50 to-white">
                <h3 className="font-semibold text-base text-gray-900">Vigencia</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Fecha de Emisión *</Label>
                    <Input 
                      type="date" 
                      value={createFechaEmision} 
                      onChange={(e) => setCreateFechaEmision(e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Fecha de Expiración *</Label>
                    <Input 
                      type="date" 
                      value={createFechaExpiracion} 
                      onChange={(e) => setCreateFechaExpiracion(e.target.value)} 
                    />
                  </div>
                </div>
              </div>

              {/* Información Personal */}
              <div className="space-y-4 p-5 border rounded-xl bg-gradient-to-br from-green-50/30 to-white">
                <h3 className="font-semibold text-base text-gray-900 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Información Personal
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Nombre Completo *</Label>
                    <Input 
                      value={createNombreCompleto} 
                      onChange={(e) => setCreateNombreCompleto(e.target.value)} 
                      placeholder="Juan Pérez González"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Email *</Label>
                    <Input 
                      type="email" 
                      value={createEmail} 
                      onChange={(e) => setCreateEmail(e.target.value)} 
                      placeholder="juan@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-500 uppercase">Celular</Label>
                    <Input 
                      value={createCelular} 
                      onChange={(e) => setCreateCelular(e.target.value)} 
                      placeholder="70123456"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Tab: Empresas */}
            <TabsContent value="empresas" className="space-y-4 py-6">
              <div className="p-5 border rounded-xl bg-gradient-to-br from-amber-50/30 to-white">
                <h3 className="font-semibold text-base text-gray-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Empresas Asociadas
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Selecciona las empresas que deseas vincular a este socio (opcional)
                </p>
                
                {/* Lista de empresas disponibles */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {availableEmpresas.length === 0 ? (
                    <p className="text-center text-gray-400 py-8">No hay empresas disponibles</p>
                  ) : (
                    availableEmpresas.map((empresa) => {
                      const isSelected = createCatalogoIds.includes(empresa.id);
                      return (
                        <div
                          key={empresa.id}
                          onClick={() => {
                            if (isSelected) {
                              setCreateCatalogoIds(createCatalogoIds.filter(id => id !== empresa.id));
                            } else {
                              setCreateCatalogoIds([...createCatalogoIds, empresa.id]);
                            }
                          }}
                          className={`
                            flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all
                            ${isSelected 
                              ? 'border-slate-900 bg-slate-50' 
                              : 'border-gray-200 bg-white hover:border-slate-300'
                            }
                          `}
                        >
                          <div className={`
                            w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 transition-all
                            ${isSelected ? 'bg-slate-900 border-slate-900' : 'bg-white border-gray-300'}
                          `}>
                            {isSelected && (
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900">{empresa.nombre}</p>
                            <p className="text-sm text-gray-500">{empresa.tipo || 'Sin categoría'}</p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-900">
                    <strong>{createCatalogoIds.length}</strong> empresa{createCatalogoIds.length !== 1 ? 's' : ''} seleccionada{createCatalogoIds.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Tab: Imagen */}
            <TabsContent value="imagen" className="space-y-4 py-6">
              <div className="p-5 border rounded-xl bg-gradient-to-br from-purple-50/30 to-white">
                <h3 className="font-semibold text-base text-gray-900 mb-4 flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Imagen de Perfil
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Sube una imagen de perfil para el socio (opcional). El código QR se generará automáticamente.
                </p>
                
                <input 
                  ref={createLogoInputRef} 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setCreateLogo(e.target.files?.[0] || null)} 
                  className="hidden" 
                />
                
                <div className="flex flex-col items-center gap-4">
                  {createLogo ? (
                    <div className="relative">
                      <img 
                        src={URL.createObjectURL(createLogo)} 
                        alt="Preview" 
                        className="w-40 h-40 object-cover rounded-xl border-4 border-white shadow-lg"
                      />
                      <Button
                        size="sm"
                        variant="destructive"
                        className="absolute -top-2 -right-2 rounded-full w-8 h-8 p-0"
                        onClick={() => setCreateLogo(null)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="w-40 h-40 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                      <Upload className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  
                  <Button 
                    variant="outline" 
                    onClick={() => createLogoInputRef.current?.click()}
                    className="w-full max-w-xs"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {createLogo ? 'Cambiar Imagen' : 'Seleccionar Imagen'}
                  </Button>
                  
                  {createLogo && (
                    <p className="text-sm text-gray-500">{createLogo.name}</p>
                  )}
                </div>

                <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-100">
                  <p className="text-sm text-amber-900">
                    ℹ️ El código QR de la credencial se generará automáticamente después de crear el socio.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Botones de Acción */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleCreateSocio} 
              className="bg-slate-900 hover:bg-slate-800 text-white"
              disabled={!createCi || !createNombreCompleto || !createEmail || !createMatricula || !createNombreSocio || !createFechaEmision || !createFechaExpiracion}
            >
              <Save className="w-4 h-4 mr-2" />
              Crear Socio
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default SociosTab;