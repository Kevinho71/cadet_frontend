import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  CheckCircle2,
  FileText,
  Clock,
  Link as LinkIcon,
  CreditCard,
  Send,
  Users,
} from 'lucide-react';
import { REQUISITOS_AFILIACION, PASOS_COLEGIATURA } from '@/shared/constants/mockData';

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

export function AfiliacionPage() {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    email: '',
    celular: '',
    consulta: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Pre-solicitud enviada:', formData);
    alert('Formulario enviado correctamente. Nos contactaremos contigo pronto.');
    setFormData({
      nombreCompleto: '',
      email: '',
      celular: '',
      consulta: '',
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

  const stepIcons = {
    'file-text': FileText,
    'clock': Clock,
    'link': LinkIcon,
    'credit-card': CreditCard,
    'check-circle': CheckCircle2,
  };

  return (
    <div className="afiliacion-page">
      {/* Hero Section */}
      <section className="relative min-h-[300px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
            alt="Oficina moderna"
            className="w-full h-full object-cover"
          />
          {/* Green Overlay */}
          <div className="absolute inset-0 bg-green-900/25" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Afiliación Profesional
            </h1>
            <p className="text-xl text-white/95 leading-relaxed">
              Forma parte de la institución que jerarquiza y defiende el ejercicio de la
              Administración de Empresas en Tarija.
            </p>
          </div>
        </div>
      </section>

      {/* Requisitos Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Requisitos de Admisión
              </h2>
              <p className="text-lg text-gray-600">
                Para garantizar la excelencia profesional, solicitamos la siguiente documentación
                obligatoria.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REQUISITOS_AFILIACION.map((requisito) => (
                <div
                  key={requisito.id}
                  className="flex items-start gap-4 p-6 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{requisito.titulo}</h3>
                    {requisito.descripcion && (
                      <p className="text-sm text-gray-600">{requisito.descripcion}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Ruta de Colegiatura */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Ruta de Colegiatura
              </h2>
              <p className="text-lg text-gray-600">
                Un proceso transparente y ágil para integrarte a nuestra comunidad.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {PASOS_COLEGIATURA.map((paso, index) => {
                const Icon = stepIcons[paso.icono as keyof typeof stepIcons] || FileText;
                return (
                  <div key={paso.id} className="text-center">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-md border-2 border-green-100">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      {index < PASOS_COLEGIATURA.length - 1 && (
                        <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-green-200" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-primary mb-2">PASO {paso.id}</div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">{paso.titulo}</h3>
                    <p className="text-sm text-gray-600">{paso.descripcion}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Inversión Profesional */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="border border-gray-200 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
                Inversión Profesional
              </h2>
              
              <div className="bg-green-50 rounded-xl p-8 text-center mb-8">
                <div className="text-sm text-gray-600 uppercase tracking-wide mb-2">
                  CUOTA MENSUAL DE SOCIO
                </div>
                <div className="text-5xl font-bold text-primary mb-2">
                  50 Bs <span className="text-2xl text-gray-600">/mes</span>
                </div>
                <p className="text-sm text-gray-600">
                  Descuentos disponibles por pago anual adelantado.
                </p>
              </div>

              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-primary mb-2">Beneficios incluidos:</h3>
                  <p className="text-sm text-gray-700">
                    Certificación RNI, defensa profesional, acceso al club de beneficios, descuentos
                    en postgrados y participación en asambleas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Contact Form */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 bg-gradient-to-br from-green-50 to-emerald-50"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Inicia tu Solicitud
                </h2>
                <p className="text-gray-600">
                  Completa tus datos de contacto para recibir los requisitos detallados y el
                  formulario oficial.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="nombreCompleto" className="text-sm font-bold text-gray-700 uppercase">
                    Nombre Completo *
                  </Label>
                  <Input
                    id="nombreCompleto"
                    name="nombreCompleto"
                    type="text"
                    value={formData.nombreCompleto}
                    onChange={handleChange}
                    required
                    className="mt-2 h-12"
                    placeholder="Ej. Lic. Juan Pérez"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="text-sm font-bold text-gray-700 uppercase">
                      Correo Electrónico *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12"
                      placeholder="ejemplo@correo.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="celular" className="text-sm font-bold text-gray-700 uppercase">
                      Celular / WhatsApp *
                    </Label>
                    <Input
                      id="celular"
                      name="celular"
                      type="tel"
                      value={formData.celular}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12"
                      placeholder="+591 70000000"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="consulta" className="text-sm font-bold text-gray-700 uppercase">
                    Consulta Adicional
                  </Label>
                  <Textarea
                    id="consulta"
                    name="consulta"
                    value={formData.consulta}
                    onChange={handleChange}
                    rows={4}
                    className="mt-2 resize-none"
                    placeholder="¿Tienes alguna duda sobre los requisitos o el proceso?"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 h-14 text-base"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Enviar Pre-Solicitud
                </Button>

                <p className="text-xs text-center text-gray-500">
                  Al enviar este formulario, aceptas ser contactado por la secretaría del CADET para
                  fines de afiliación.
                </p>
              </form>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default AfiliacionPage;
