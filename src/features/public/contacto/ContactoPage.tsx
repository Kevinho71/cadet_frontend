import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send, Building2 } from 'lucide-react';
import { CONTACTO } from '@/shared/constants/mockData';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.');
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="contacto-page bg-slate-50 min-h-screen">
      {/* Hero Section - Intacto */}
      <section className="relative min-h-[350px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            alt="Contacto CADET"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-green-800/25" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm font-medium mb-6 border border-white/20">
                <Mail className="w-4 h-4" /> Atención al Socio
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Estamos aquí para ayudarte
            </h1>
            <p className="text-lg text-white/90 leading-relaxed mb-8 max-w-2xl">
              Ponte en contacto con nuestro equipo administrativo para resolver dudas sobre afiliaciones, 
              beneficios o trámites institucionales.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 -mt-10 relative z-20"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Columna Izquierda: Formulario (2/3) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10">
                <div className="mb-8 border-b border-slate-100 pb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Envíanos un Mensaje
                    </h2>
                    <p className="text-slate-500 mt-2">
                      Completa el formulario y un asesor se pondrá en contacto contigo a la brevedad.
                    </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-slate-700 font-medium text-sm">Nombre Completo <span className="text-emerald-600">*</span></Label>
                      <Input
                        id="nombre"
                        name="nombre"
                        type="text"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 rounded-lg"
                        placeholder="Ej: Juan Pérez"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-700 font-medium text-sm">Correo Electrónico <span className="text-emerald-600">*</span></Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 rounded-lg"
                        placeholder="ejemplo@correo.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="telefono" className="text-slate-700 font-medium text-sm">Teléfono</Label>
                      <Input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        value={formData.telefono}
                        onChange={handleChange}
                        className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 rounded-lg"
                        placeholder="+591"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="asunto" className="text-slate-700 font-medium text-sm">Asunto <span className="text-emerald-600">*</span></Label>
                      <Input
                        id="asunto"
                        name="asunto"
                        type="text"
                        value={formData.asunto}
                        onChange={handleChange}
                        required
                        className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 rounded-lg"
                        placeholder="Ej: Consulta sobre cuotas"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje" className="text-slate-700 font-medium text-sm">Mensaje <span className="text-emerald-600">*</span></Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 resize-none p-4 rounded-lg"
                      placeholder="Escribe tu consulta aquí..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto md:min-w-[200px] h-12 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 hover:-translate-y-0.5 transition-all duration-300 font-semibold rounded-lg"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Mensaje
                  </Button>
                </form>
              </div>
            </div>

            {/* Columna Derecha: Info (1/3) */}
            <div className="space-y-6">
              <div className="bg-slate-900 rounded-2xl shadow-xl p-8 text-white h-full relative overflow-hidden">
                {/* Decoración de fondo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
                
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-emerald-400" />
                  Información Corporativa
                </h3>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                      <MapPin className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-emerald-50 mb-1 text-sm uppercase tracking-wide opacity-80">Oficina Central</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {CONTACTO.direccion}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                      <Phone className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-emerald-50 mb-1 text-sm uppercase tracking-wide opacity-80">Teléfono</h4>
                      <a
                        href={`tel:${CONTACTO.telefono}`}
                        className="text-white hover:text-emerald-400 transition-colors text-lg font-medium"
                      >
                        {CONTACTO.telefono}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                      <Mail className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-emerald-50 mb-1 text-sm uppercase tracking-wide opacity-80">Correo</h4>
                      <a
                        href={`mailto:${CONTACTO.email}`}
                        className="text-white hover:text-emerald-400 transition-colors text-sm"
                      >
                        {CONTACTO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                      <Clock className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-emerald-50 mb-1 text-sm uppercase tracking-wide opacity-80">Horario de Atención</h4>
                      <p className="text-slate-300 text-sm">{CONTACTO.horario}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Sección Mapa - Full Width (Solución al error visual) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-12 bg-white border-t border-slate-100"
      >
        <div className="container mx-auto px-4">
            <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-slate-900">Nuestra Ubicación</h3>
                <p className="text-slate-500 text-sm mt-1">Visítanos en nuestras oficinas para una atención personalizada.</p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-[400px] w-full bg-slate-100 relative group">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.346!2d-64.733!3d-21.536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDMyJzA5LjYiUyA2NMKwNDMnNTguOCJX!5e0!3m2!1ses!2sbo!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación CADET"
                    className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                />
                {/* Overlay Interactivo */}
                <div className="absolute inset-0 bg-slate-900/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />
            </div>
        </div>
      </motion.section>
    </div>
  );
}

export default ContactoPage;