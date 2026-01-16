import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
// CAMBIO: Usamos Sheet en lugar de Dialog para formularios complejos
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Plus, Edit, Eye, EyeOff, Calendar, FileText, Image as ImageIcon, Bold, Italic, List, Link as LinkIcon, MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Mock data temporal
const mockPublicaciones = [
  {
    id: 1,
    tipo: 'noticia',
    titulo: 'Tendencias de Gestión Empresarial 2025',
    slug: 'tendencias-gestion-empresarial-2025',
    resumen: 'Descubre las nuevas metodologías ágiles que están transformando la administración moderna en Bolivia.',
    contenido: 'Contenido completo de la noticia...',
    fechaEvento: null,
    publicado: true,
    fkAutor: 1,
  },
  {
    id: 2,
    tipo: 'evento',
    titulo: 'Gala Anual de Negocios 2025',
    slug: 'gala-anual-negocios-2025',
    resumen: 'Únete a la celebración más importante del sector empresarial en Tarija.',
    contenido: 'Detalles del evento...',
    fechaEvento: '2025-03-15T19:00:00',
    publicado: false,
    fkAutor: 1,
  },
];

export function PublicacionesTab() {
  const [publicaciones] = useState(mockPublicaciones);
  const [showSheet, setShowSheet] = useState(false); // Cambiado nombre para semántica
  const [selectedTipo, setSelectedTipo] = useState<'noticia' | 'evento'>('noticia');
  const [formData, setFormData] = useState({
    titulo: '',
    resumen: '',
    contenido: '',
    urlImagen: '',
    fechaEvento: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Crear publicación:', { ...formData, tipo: selectedTipo });
    alert('Esta funcionalidad estará disponible cuando el backend implemente los endpoints de publicaciones');
    setShowSheet(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Corporativo */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Comunicados y Eventos</h2>
          <p className="text-sm text-gray-500 mt-1">Gestiona las noticias, artículos y eventos de la institución.</p>
        </div>
        <Button onClick={() => setShowSheet(true)} className="bg-slate-900 hover:bg-slate-800 text-white shadow-sm">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Publicación
        </Button>
      </div>

      {/* Métricas / Resumen rápido */}
      <div className="flex gap-2">
        <Badge variant="outline" className="px-3 py-1 border-gray-300 text-gray-600 font-normal">
            <span className="font-bold text-gray-900 mr-1">2</span> Noticias
        </Badge>
        <Badge variant="outline" className="px-3 py-1 border-gray-300 text-gray-600 font-normal">
            <span className="font-bold text-gray-900 mr-1">2</span> Eventos
        </Badge>
        <Badge variant="secondary" className="px-3 py-1 bg-gray-100 text-gray-600 font-normal hover:bg-gray-200">
            <span className="font-bold text-gray-900 mr-1">1</span> Borrador
        </Badge>
      </div>

      {/* Grid de publicaciones */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {publicaciones.map((pub) => (
          <div key={pub.id} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-lg transition-all duration-300 flex flex-col">
            {/* Imagen placeholder profesional */}
            <div className="h-48 bg-gradient-to-t from-gray-900 to-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                     <span className="text-5xl font-bold opacity-20 select-none">
                        {pub.titulo.charAt(0)}
                     </span>
                </div>
                {/* Badge de estado superpuesto */}
                <div className="absolute top-3 right-3">
                    <Badge className={`${pub.publicado ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-amber-500 hover:bg-amber-600'} text-white border-none shadow-sm`}>
                        {pub.publicado ? 'Publicado' : 'Borrador'}
                    </Badge>
                </div>
            </div>
            
            {/* Contenido */}
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className={`uppercase text-[10px] tracking-wider ${pub.tipo === 'noticia' ? 'text-blue-600 border-blue-200 bg-blue-50' : 'text-purple-600 border-purple-200 bg-purple-50'}`}>
                  {pub.tipo === 'noticia' ? 'Noticia' : 'Evento'}
                </Badge>
                {pub.tipo === 'evento' && pub.fechaEvento && (
                  <span className="text-xs text-gray-500 flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(pub.fechaEvento).toLocaleDateString('es-BO', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                )}
              </div>
              
              <h3 className="font-bold text-lg mb-2 text-gray-900 leading-tight group-hover:text-blue-700 transition-colors">
                  {pub.titulo}
              </h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-3 leading-relaxed">
                  {pub.resumen}
              </p>
              
              {/* Footer de la tarjeta */}
              <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Autor ID: {pub.fkAutor}</span>
                <div className="flex gap-1">
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-gray-900">
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-gray-900">
                        {pub.publicado ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-gray-900">
                        <MoreHorizontal className="w-4 h-4" />
                    </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SHEET: Crear/Editar Publicación 
        (Reemplazo del Dialog para estilo Enterprise)
      */}
      <Sheet open={showSheet} onOpenChange={setShowSheet}>
        <SheetContent className="w-full sm:max-w-[800px] p-0 border-l shadow-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col h-full bg-white">
            
            {/* Header Fijo */}
            <SheetHeader className="p-6 border-b bg-gray-50/50 shrink-0 text-left">
                <SheetTitle className="text-xl font-bold text-gray-900">Editor de Contenido</SheetTitle>
                <SheetDescription>
                    Crea noticias o programa eventos para la plataforma.
                </SheetDescription>
            </SheetHeader>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto bg-white">
                <div className="p-6 space-y-8">
                    
                    {/* Sección: Tipo de Contenido */}
                    <div className="space-y-3">
                        <Label className="text-sm font-semibold text-gray-900">¿Qué deseas publicar?</Label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setSelectedTipo('noticia')}
                                className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${
                                selectedTipo === 'noticia'
                                    ? 'border-blue-600 bg-blue-50/50 text-blue-700 ring-1 ring-blue-600'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                                }`}
                            >
                                <FileText className="w-6 h-6 mb-2" />
                                <span className="font-medium text-sm">Noticia / Artículo</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setSelectedTipo('evento')}
                                className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${
                                selectedTipo === 'evento'
                                    ? 'border-blue-600 bg-blue-50/50 text-blue-700 ring-1 ring-blue-600'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                                }`}
                            >
                                <Calendar className="w-6 h-6 mb-2" />
                                <span className="font-medium text-sm">Evento / Agenda</span>
                            </button>
                        </div>
                    </div>

                    <Separator />

                    {/* Sección: Detalles */}
                    <div className="space-y-5">
                        <div className="grid gap-5">
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700">Título Principal *</Label>
                                <Input
                                    value={formData.titulo}
                                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                                    placeholder="Ej: Nuevos convenios institucionales 2026"
                                    required
                                    className="font-medium text-lg h-12"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <Label className="text-sm font-medium text-gray-700">Categoría</Label>
                                    <select
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        defaultValue="Comunicados"
                                    >
                                        <option>Comunicados</option>
                                        <option>Institucional</option>
                                        <option>Actualidad</option>
                                        <option>Capacitación</option>
                                        <option>Eventos</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-sm font-medium text-gray-700">URL Imagen Destacada</Label>
                                    <div className="relative">
                                        <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <Input
                                            value={formData.urlImagen}
                                            onChange={(e) => setFormData({ ...formData, urlImagen: e.target.value })}
                                            placeholder="https://..."
                                            className="pl-9"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {selectedTipo === 'evento' && (
                            <div className="p-4 bg-yellow-50/50 border border-yellow-100 rounded-lg">
                                <div className="space-y-2">
                                    <Label className="text-yellow-800 font-semibold">Fecha y Hora del Evento</Label>
                                    <Input
                                        type="datetime-local"
                                        value={formData.fechaEvento}
                                        onChange={(e) => setFormData({ ...formData, fechaEvento: e.target.value })}
                                        className="bg-white"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Resumen Corto *</Label>
                            <Textarea
                                value={formData.resumen}
                                onChange={(e) => setFormData({ ...formData, resumen: e.target.value })}
                                placeholder="Escribe una introducción breve (máx 200 caracteres)..."
                                rows={2}
                                required
                                className="resize-none"
                            />
                            <p className="text-xs text-gray-400 text-right">0/200</p>
                        </div>
                    </div>

                    <Separator />

                    {/* Sección: Editor de Contenido */}
                    <div className="space-y-3">
                        <Label className="text-sm font-medium text-gray-700">Contenido Detallado</Label>
                        <div className="border rounded-lg shadow-sm focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                            {/* Toolbar simulada */}
                            <div className="bg-gray-50 border-b p-2 flex items-center gap-1 overflow-x-auto">
                                <Button type="button" size="sm" variant="ghost" className="h-8 w-8 p-0"><Bold className="w-4 h-4" /></Button>
                                <Button type="button" size="sm" variant="ghost" className="h-8 w-8 p-0"><Italic className="w-4 h-4" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-1" />
                                <Button type="button" size="sm" variant="ghost" className="h-8 w-8 p-0"><List className="w-4 h-4" /></Button>
                                <Button type="button" size="sm" variant="ghost" className="h-8 w-8 p-0"><LinkIcon className="w-4 h-4" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-1" />
                                <span className="text-xs text-gray-400 ml-auto px-2">Markdown soportado</span>
                            </div>
                            <Textarea
                                value={formData.contenido}
                                onChange={(e) => setFormData({ ...formData, contenido: e.target.value })}
                                placeholder="Escribe tu artículo aquí..."
                                rows={12}
                                className="border-0 focus-visible:ring-0 resize-none p-4 font-normal text-base leading-relaxed"
                                required
                            />
                        </div>
                    </div>

                </div>
            </div>

            {/* Footer Fijo */}
            <div className="p-4 border-t bg-white shrink-0 flex items-center justify-between">
                <p className="text-xs text-gray-400">
                    * Los cambios se guardan como borrador automáticamente
                </p>
                <div className="flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setShowSheet(false)}>
                        Cancelar
                    </Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-6">
                        Publicar
                    </Button>
                </div>
            </div>

          </form>
        </SheetContent>
      </Sheet>

      {/* Mock Alert */}
      <div className="rounded-lg border border-dashed border-gray-300 p-4 bg-gray-50/50 flex items-center justify-center text-sm text-gray-500">
        <span>Sistema de gestión de contenidos en modo demostración.</span>
      </div>
    </div>
  );
}

export default PublicacionesTab;