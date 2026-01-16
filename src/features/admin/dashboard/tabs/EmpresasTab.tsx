import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
// CAMBIO: Usamos Sheet para el formulario principal
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { catalogoService } from '@/shared/api/catalogoService';
import { locationService, type LocationsAllDTO } from '@/shared/api/locationService';
import type { CatalogoResponseDTO } from '@/shared/types/api.types';
import { Search, Plus, Edit, Power, Save, X, MapPin, Upload, Trash2, Building2, Globe, Tag, Image as ImageIcon } from 'lucide-react';

export function EmpresasTab() {
  const [allEmpresas, setAllEmpresas] = useState<CatalogoResponseDTO[]>([]);
  const [filteredEmpresas, setFilteredEmpresas] = useState<CatalogoResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Diálogos
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEmpresa, setSelectedEmpresa] = useState<CatalogoResponseDTO | null>(null);

  // Ubicaciones
  const [locations, setLocations] = useState<LocationsAllDTO | null>(null);
  const [selectedPais, setSelectedPais] = useState<number | ''>('');
  const [selectedDepartamento, setSelectedDepartamento] = useState<number | ''>('');
  const [selectedProvincia, setSelectedProvincia] = useState<number | ''>('');

  // Formulario
  const [formNit, setFormNit] = useState('');
  const [formNombre, setFormNombre] = useState('');
  const [formDescripcion, setFormDescripcion] = useState('');
  const [formDireccion, setFormDireccion] = useState('');
  const [formTipo, setFormTipo] = useState('');
  const [formEstado, setFormEstado] = useState(1);
  const [formDescuentos, setFormDescuentos] = useState<string[]>([]);
  const [newDescuento, setNewDescuento] = useState('');
  const [formLatitud, setFormLatitud] = useState('');
  const [formLongitud, setFormLongitud] = useState('');
  
  // Archivos
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const imagenesInputRef = useRef<HTMLInputElement>(null);
  const [selectedLogo, setSelectedLogo] = useState<File | null>(null);
  const [selectedBanner, setSelectedBanner] = useState<File | null>(null);
  const [selectedImagenes, setSelectedImagenes] = useState<File[]>([]);

  const hasFetched = useRef(false);

  const loadEmpresas = async () => {
    try {
      setLoading(true);
      const data = await catalogoService.getAll();
      setAllEmpresas(data);
      setFilteredEmpresas(data);
    } catch (error) {
      console.error('Error al cargar empresas:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadLocations = async () => {
    try {
      const data = await locationService.getAll();
      setLocations(data);
    } catch (error) {
      console.error('Error al cargar ubicaciones:', error);
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      loadEmpresas();
      loadLocations();
    }
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredEmpresas(allEmpresas);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = allEmpresas.filter(empresa =>
      empresa.nombre.toLowerCase().includes(term) ||
      empresa.nit.toLowerCase().includes(term) ||
      (empresa.tipo && empresa.tipo.toLowerCase().includes(term))
    );
    setFilteredEmpresas(filtered);
  }, [searchTerm, allEmpresas]);

  const openCreateDialog = () => {
    setIsEditMode(false);
    setSelectedEmpresa(null);
    resetForm();
    setShowEditDialog(true);
  };

  const openEditDialog = (empresa: CatalogoResponseDTO) => {
    setIsEditMode(true);
    setSelectedEmpresa(empresa);
    setFormNit(empresa.nit);
    setFormNombre(empresa.nombre);
    setFormDescripcion(empresa.descripcion || '');
    setFormDireccion(empresa.direccion || '');
    setFormTipo(empresa.tipo || '');
    setFormEstado(empresa.estado);
    setFormDescuentos(empresa.descuentos || []);
    setSelectedPais(empresa.pais || '');
    setSelectedDepartamento(empresa.departamento || '');
    setSelectedProvincia(empresa.provincia || '');
    setFormLatitud(empresa.latitud || '');
    setFormLongitud(empresa.longitud || '');
    setShowEditDialog(true);
  };

  const resetForm = () => {
    setFormNit('');
    setFormNombre('');
    setFormDescripcion('');
    setFormDireccion('');
    setFormTipo('');
    setFormEstado(1);
    setFormDescuentos([]);
    setNewDescuento('');
    setSelectedPais('');
    setSelectedDepartamento('');
    setSelectedProvincia('');
    setFormLatitud('');
    setFormLongitud('');
    setSelectedLogo(null);
    setSelectedBanner(null);
    setSelectedImagenes([]);
  };

  const handleAddDescuento = () => {
    if (newDescuento.trim()) {
      setFormDescuentos([...formDescuentos, newDescuento.trim()]);
      setNewDescuento('');
    }
  };

  const handleRemoveDescuento = (index: number) => {
    setFormDescuentos(formDescuentos.filter((_, i) => i !== index));
  };

  const handleSaveEmpresa = async () => {
    try {
      const formData = new FormData();
      formData.append('nit', formNit);
      formData.append('nombre', formNombre);
      formData.append('descripcion', formDescripcion);
      formData.append('direccion', formDireccion);
      formData.append('descuentos', JSON.stringify(formDescuentos));
      formData.append('tipo', formTipo);
      formData.append('longitud', formLongitud);
      formData.append('latitud', formLatitud);
      formData.append('estado', formEstado.toString());
      
      if (selectedPais) formData.append('pais', selectedPais.toString());
      if (selectedDepartamento) formData.append('departamento', selectedDepartamento.toString());
      if (selectedProvincia) formData.append('provincia', selectedProvincia.toString());
      
      if (selectedLogo) formData.append('logo', selectedLogo);
      if (selectedBanner) formData.append('banner', selectedBanner);
      selectedImagenes.forEach(img => formData.append('imagenes', img));

      if (isEditMode && selectedEmpresa) {
        await catalogoService.update(selectedEmpresa.id, formData);
        alert('✅ Empresa actualizada exitosamente');
      } else {
        await catalogoService.create(formData);
        alert('✅ Empresa creada exitosamente');
      }

      setShowEditDialog(false);
      hasFetched.current = false;
      await loadEmpresas();
    } catch (error) {
      console.error('Error al guardar empresa:', error);
      alert('❌ Error al guardar la empresa');
    }
  };

  const handleChangeStatus = async (empresa: CatalogoResponseDTO) => {
    try {
      await catalogoService.changeStatus(empresa.id);
      alert(`✅ Estado cambiado a ${empresa.estado === 1 ? 'Inactivo' : 'Activo'}`);
      hasFetched.current = false;
      await loadEmpresas();
    } catch (error) {
      console.error('Error al cambiar estado:', error);
      alert('❌ Error al cambiar el estado');
    }
  };

  // Filtrar departamentos según país seleccionado
  const departamentosFiltrados = locations?.departamentos.filter(
    dep => selectedPais === '' || dep.paisId === selectedPais
  ) || [];

  // Filtrar provincias según departamento seleccionado
  const provinciasFiltradas = locations?.provincias.filter(
    prov => selectedDepartamento === '' || prov.departamentoId === selectedDepartamento
  ) || [];

  return (
    <div className="space-y-6">
      {/* Barra de búsqueda */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative flex-1 w-full max-w-lg">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar por nombre, NIT, tipo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10 border-gray-200 focus:ring-slate-900"
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 font-medium hidden sm:inline-block">
            {filteredEmpresas.length} empresas encontradas
          </span>
          <Button onClick={openCreateDialog} className="bg-slate-900 hover:bg-slate-800 text-white shadow-sm">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Empresa
          </Button>
        </div>
      </div>

      {/* Tabla */}
      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="w-[80px] font-semibold text-gray-700">ID</TableHead>
              <TableHead className="font-semibold text-gray-700">Nombre</TableHead>
              <TableHead className="font-semibold text-gray-700">NIT</TableHead>
              <TableHead className="font-semibold text-gray-700">Tipo</TableHead>
              <TableHead className="font-semibold text-gray-700">Dirección</TableHead>
              <TableHead className="font-semibold text-gray-700">Estado</TableHead>
              <TableHead className="text-right font-semibold text-gray-700">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-gray-500">
                  Cargando empresas...
                </TableCell>
              </TableRow>
            ) : filteredEmpresas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-gray-500">
                  No se encontraron resultados
                </TableCell>
              </TableRow>
            ) : (
              filteredEmpresas.map((empresa) => (
                <TableRow key={empresa.id} className="hover:bg-gray-50 transition-colors">
                  <TableCell className="font-medium text-gray-500">{empresa.id}</TableCell>
                  <TableCell className="font-medium text-gray-900">{empresa.nombre}</TableCell>
                  <TableCell className="text-gray-600 font-mono text-sm">{empresa.nit}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-700 border-slate-200">
                      {empresa.tipo || 'Sin tipo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600 max-w-[200px] truncate" title={empresa.direccion}>
                    {empresa.direccion || 'Sin dirección'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={empresa.estado === 1 ? "default" : "secondary"} className={empresa.estado === 1 ? "bg-emerald-600 hover:bg-emerald-700" : ""}>
                      {empresa.estado === 1 ? 'Activa' : 'Inactiva'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-slate-900" onClick={() => openEditDialog(empresa)} title="Editar">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className={`h-8 w-8 ${empresa.estado === 1 ? 'text-red-600 hover:text-red-800 hover:bg-red-50' : 'text-green-600 hover:text-green-800 hover:bg-green-50'}`} onClick={() => handleChangeStatus(empresa)} title={empresa.estado === 1 ? 'Desactivar' : 'Activar'}>
                        <Power className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* ----------------------------------------------------
        SHEET: Crear/Editar Empresa (Reemplazo del Dialog)
        ---------------------------------------------------- 
      */}
      <Sheet open={showEditDialog} onOpenChange={setShowEditDialog}>
        <SheetContent className="w-full sm:max-w-[900px] p-0 border-l shadow-2xl">
            <div className="flex flex-col h-full bg-white">
                
                {/* Header Fijo */}
                <SheetHeader className="p-6 pb-4 border-b bg-gray-50/50 shrink-0 text-left">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <div>
                            <SheetTitle className="text-xl font-bold text-gray-900">
                                {isEditMode ? 'Editar Empresa' : 'Registrar Nueva Empresa'}
                            </SheetTitle>
                            <SheetDescription>
                                {isEditMode ? `Actualizando datos de: ${formNombre}` : 'Complete la información para añadir al catálogo'}
                            </SheetDescription>
                        </div>
                    </div>
                </SheetHeader>

                {/* Contenido Scrolleable */}
                <div className="flex-1 overflow-y-auto bg-gray-50/30">
                    <div className="p-6 space-y-6 pb-24">
                        
                        {/* Sección: Información Básica */}
                        <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                            <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-blue-500" />
                                Información General
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <Label>NIT <span className="text-red-500">*</span></Label>
                                    <Input value={formNit} onChange={(e) => setFormNit(e.target.value)} placeholder="Ej: 1234567890" className="h-10" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Nombre Comercial <span className="text-red-500">*</span></Label>
                                    <Input value={formNombre} onChange={(e) => setFormNombre(e.target.value)} placeholder="Ej: Tech Solutions SRL" className="h-10" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Tipo / Rubro</Label>
                                    <Input value={formTipo} onChange={(e) => setFormTipo(e.target.value)} placeholder="Ej: Tecnología, Gastronomía" className="h-10" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Estado Operativo</Label>
                                    <select value={formEstado} onChange={(e) => setFormEstado(Number(e.target.value))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        <option value={1}>Activa</option>
                                        <option value={0}>Inactiva</option>
                                    </select>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label>Dirección Física</Label>
                                    <Input value={formDireccion} onChange={(e) => setFormDireccion(e.target.value)} placeholder="Calle Principal #123, Zona Central" className="h-10" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label>Descripción</Label>
                                    <Textarea value={formDescripcion} onChange={(e) => setFormDescripcion(e.target.value)} placeholder="Describa los servicios o productos de la empresa..." rows={3} className="resize-none" />
                                </div>
                            </div>
                        </div>

                        {/* Sección: Ubicación Geográfica */}
                        <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                            <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                                <Globe className="w-4 h-4 text-green-500" />
                                Ubicación Geográfica
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>País</Label>
                                    <select 
                                        value={selectedPais} 
                                        onChange={(e) => {
                                            setSelectedPais(e.target.value ? Number(e.target.value) : '');
                                            setSelectedDepartamento('');
                                            setSelectedProvincia('');
                                        }} 
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                    >
                                        <option value="">Seleccione...</option>
                                        {locations?.paises.map(pais => (
                                            <option key={pais.id} value={pais.id}>{pais.nombre}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Departamento</Label>
                                    <select 
                                        value={selectedDepartamento} 
                                        onChange={(e) => {
                                            setSelectedDepartamento(e.target.value ? Number(e.target.value) : '');
                                            setSelectedProvincia('');
                                        }}
                                        disabled={!selectedPais}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-50"
                                    >
                                        <option value="">Seleccione...</option>
                                        {departamentosFiltrados.map(dep => (
                                            <option key={dep.id} value={dep.id}>{dep.nombre}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Provincia</Label>
                                    <select 
                                        value={selectedProvincia} 
                                        onChange={(e) => setSelectedProvincia(e.target.value ? Number(e.target.value) : '')}
                                        disabled={!selectedDepartamento}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-50"
                                    >
                                        <option value="">Seleccione...</option>
                                        {provinciasFiltradas.map(prov => (
                                            <option key={prov.id} value={prov.id}>{prov.nombre}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="pt-2 border-t mt-2">
                                <div className="flex items-center gap-2 mb-3">
                                    <MapPin className="w-4 h-4 text-slate-500" />
                                    <span className="text-sm font-medium text-slate-700">Coordenadas GPS</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-500">Latitud</Label>
                                        <Input 
                                            type="number" 
                                            step="any"
                                            value={formLatitud} 
                                            onChange={(e) => setFormLatitud(e.target.value)} 
                                            placeholder="-21.5355" 
                                            className="font-mono text-sm h-9"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-500">Longitud</Label>
                                        <Input 
                                            type="number" 
                                            step="any"
                                            value={formLongitud} 
                                            onChange={(e) => setFormLongitud(e.target.value)} 
                                            placeholder="-64.7295" 
                                            className="font-mono text-sm h-9"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sección: Descuentos */}
                        <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                            <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                                <Tag className="w-4 h-4 text-purple-500" />
                                Descuentos y Beneficios
                            </h3>
                            <div className="space-y-3">
                                {formDescuentos.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {formDescuentos.map((descuento, index) => (
                                            <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1 flex items-center gap-2 bg-purple-50 text-purple-700 border-purple-100">
                                                {descuento}
                                                <Button size="icon" variant="ghost" className="h-4 w-4 rounded-full hover:bg-purple-200" onClick={() => handleRemoveDescuento(index)}>
                                                    <X className="w-3 h-3" />
                                                </Button>
                                            </Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-400 italic">No hay descuentos registrados.</p>
                                )}
                                
                                <div className="flex gap-2 pt-2">
                                    <Input 
                                        value={newDescuento} 
                                        onChange={(e) => setNewDescuento(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddDescuento()}
                                        placeholder="Ej: 10% de descuento en todo" 
                                        className="flex-1 h-10"
                                    />
                                    <Button onClick={handleAddDescuento} variant="outline" className="h-10">
                                        <Plus className="w-4 h-4 mr-2" />
                                        Agregar
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Sección: Multimedia */}
                        <div className="space-y-4 p-5 border rounded-xl bg-white shadow-sm">
                            <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                                <ImageIcon className="w-4 h-4 text-orange-500" />
                                Multimedia
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label>Logo</Label>
                                    <input ref={logoInputRef} type="file" accept="image/*" onChange={(e) => setSelectedLogo(e.target.files?.[0] || null)} className="hidden" />
                                    <div 
                                        onClick={() => logoInputRef.current?.click()}
                                        className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center mb-2">
                                            <Upload className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <p className="text-sm font-medium text-gray-700">{selectedLogo ? selectedLogo.name : 'Subir Logo'}</p>
                                        <p className="text-xs text-gray-400 mt-1">PNG, JPG (Max 2MB)</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Banner</Label>
                                    <input ref={bannerInputRef} type="file" accept="image/*" onChange={(e) => setSelectedBanner(e.target.files?.[0] || null)} className="hidden" />
                                    <div 
                                        onClick={() => bannerInputRef.current?.click()}
                                        className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center mb-2">
                                            <Upload className="w-5 h-5 text-green-500" />
                                        </div>
                                        <p className="text-sm font-medium text-gray-700">{selectedBanner ? selectedBanner.name : 'Subir Banner'}</p>
                                        <p className="text-xs text-gray-400 mt-1">Recomendado 16:9</p>
                                    </div>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label>Galería de Imágenes</Label>
                                    <input ref={imagenesInputRef} type="file" accept="image/*" multiple onChange={(e) => setSelectedImagenes(Array.from(e.target.files || []))} className="hidden" />
                                    <Button variant="outline" className="w-full h-12 border-dashed border-2" onClick={() => imagenesInputRef.current?.click()}>
                                        <Plus className="w-4 h-4 mr-2" />
                                        {selectedImagenes.length > 0 ? `Añadir más (${selectedImagenes.length} seleccionadas)` : 'Seleccionar imágenes para la galería'}
                                    </Button>
                                    
                                    {selectedImagenes.length > 0 && (
                                        <div className="grid grid-cols-2 gap-2 mt-3">
                                            {selectedImagenes.map((img, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 border rounded text-sm">
                                                    <span className="truncate max-w-[150px]">{img.name}</span>
                                                    <Button size="icon" variant="ghost" className="h-6 w-6 text-red-500 hover:bg-red-50" onClick={() => setSelectedImagenes(selectedImagenes.filter((_, i) => i !== idx))}>
                                                        <Trash2 className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer Fijo */}
                <div className="p-4 border-t bg-white shrink-0 flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setShowEditDialog(false)} className="px-6">
                        Cancelar
                    </Button>
                    <Button onClick={handleSaveEmpresa} className="bg-slate-900 hover:bg-slate-800 text-white shadow-sm px-6 hover:text-white" disabled={!formNit || !formNombre}>
                        <Save className="w-4 h-4 mr-2" />
                        {isEditMode ? 'Guardar Cambios' : 'Crear Empresa'}
                    </Button>
                </div>
            </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default EmpresasTab;