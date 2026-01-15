// ============================================================================
// MOCK DATA - DATOS ESTÁTICOS DE LA APLICACIÓN
// ============================================================================

// Estadísticas de la landing page
export const STATS = [
  {
    id: 1,
    value: '300+',
    label: 'Socios Activos',
    icon: 'users',
  },
  {
    id: 2,
    value: '25',
    label: 'Años de Historia',
    icon: 'calendar',
  },
  {
    id: 3,
    value: '5k+',
    label: 'Empresas Impactadas',
    icon: 'building',
  },
  {
    id: 4,
    value: '40+',
    label: 'Convenios Vigentes',
    icon: 'handshake',
  },
];

// Servicios institucionales
export const SERVICES = [
  {
    id: 1,
    title: 'Directorio de Profesionales',
    description: 'Encuentra administradores colegiados y certificados para potenciar tu empresa.',
    icon: 'users',
  },
  {
    id: 2,
    title: 'Capacitación Continua',
    description: 'Cursos, talleres y diplomados para la actualización constante de nuestros socios.',
    icon: 'graduation-cap',
  },
  {
    id: 3,
    title: 'Certificación Profesional',
    description: 'Avalamos la experiencia y especialización de nuestros miembros colegiados.',
    icon: 'award',
  },
  {
    id: 4,
    title: 'Consultoría Empresarial',
    description: 'Conexión directa con expertos en finanzas, RRHH y gestión estratégica.',
    icon: 'briefcase',
  },
  {
    id: 5,
    title: 'Club de Beneficios',
    description: 'Accede a descuentos exclusivos en una red de más de 40 empresas aliadas.',
    icon: 'gift',
  },
  {
    id: 6,
    title: 'Networking',
    description: 'Espacios de encuentro para generar alianzas estratégicas y negocios.',
    icon: 'trending-up',
  },
];

// Directorio ejecutivo (mock)
export const DIRECTORIO_EJECUTIVO = [
  {
    id: 1,
    nombre: 'Lic. Carlos Mendoza',
    cargo: 'PRESIDENTE EJECUTIVO',
    imagen: '/images/directorio/carlos-mendoza.jpg',
    descripcion: 'Administrador de Empresas con más de 20 años de experiencia en el desarrollo institucional y gestión pública.',
  },
  {
    id: 2,
    nombre: 'Lic. María González',
    cargo: 'DIRECTORA ACADÉMICA',
    imagen: '/images/directorio/maria-gonzalez.jpg',
    descripcion: 'Especialista en gestión empresarial, docencia universitaria y formación de profesionales de alto nivel.',
  },
  {
    id: 3,
    nombre: 'Lic. Ana Pérez',
    cargo: 'SECRETARIA GENERAL',
    imagen: '/images/directorio/ana-perez.jpg',
    descripcion: 'Experta en desarrollo organizacional, gestión de membresías y relaciones corporativas.',
  },
  {
    id: 4,
    nombre: 'Lic. Roberto Vargas',
    cargo: 'DIRECTOR DE FINANZAS',
    imagen: '/images/directorio/roberto-vargas.jpg',
    descripcion: 'Especialista en ética profesional, auditoría y supervisión de prácticas administrativas.',
  },
];

// Misión, Visión, Valores
export const INSTITUCION = {
  mision: {
    titulo: 'Misión',
    descripcion: 'Promover la excelencia profesional en administración de empresas y garantizar servicios de calidad que impulsen el desarrollo empresarial de Tarija.',
    icono: 'target',
  },
  vision: {
    titulo: 'Visión',
    descripcion: 'Ser la organización líder en el desarrollo profesional de administradores de empresas, referente de ética y calidad en el departamento de Tarija.',
    icono: 'eye',
  },
  valores: {
    titulo: 'Valores',
    descripcion: 'Ética profesional, transparencia, responsabilidad social, innovación y compromiso con el desarrollo sostenible.',
    icono: 'shield-check',
  },
};

// Noticias (mock data)
export const NOTICIAS = [
  {
    id: 1,
    titulo: 'Tendencias de Gestión Empresarial 2025',
    slug: 'tendencias-gestion-empresarial-2025',
    categoria: 'ACTUALIDAD',
    fecha: '2025-11-19',
    resumen: 'Descubre las nuevas metodologías ágiles que están transformando la administración moderna en Bolivia.',
    imagen: '/images/noticias/gestion-2025.jpg',
  },
  {
    id: 2,
    titulo: 'Nuevo Convenio con la Cámara de Industria',
    slug: 'convenio-camara-industria',
    categoria: 'INSTITUCIONAL',
    fecha: '2025-11-17',
    resumen: 'El CADET firma alianza estratégica para fortalecer el sector industrial de Tarija.',
    imagen: '/images/noticias/convenio.jpg',
  },
  {
    id: 3,
    titulo: 'Seminario: Liderazgo en Tiempos de Cambio',
    slug: 'seminario-liderazgo-cambio',
    categoria: 'CAPACITACIÓN',
    fecha: '2025-11-14',
    resumen: 'Invitamos a todos los socios al seminario internacional sobre liderazgo adaptativo.',
    imagen: '/images/noticias/seminario.jpg',
  },
  {
    id: 4,
    titulo: 'Cena de Gala Anual del Administrador',
    slug: 'cena-gala-administrador',
    categoria: 'EVENTOS',
    fecha: '2025-11-09',
    resumen: 'Reserva tu lugar para la noche de reconocimiento al mérito profesional.',
    imagen: '/images/noticias/cena-gala.jpg',
  },
];

// Eventos próximos (agenda)
export const EVENTOS = [
  {
    id: 1,
    titulo: 'Taller de Gestión Estratégica y Planificación',
    categoria: 'CAPACITACIÓN',
    fecha: '2025-12-14',
    hora: '09:00 - 17:00',
    lugar: 'Auditorio CADET',
    capacidad: '50 personas',
    descripcion: 'Taller intensivo sobre técnicas avanzadas de planificación estratégica y gestión empresarial moderna.',
  },
  {
    id: 2,
    titulo: 'Congreso Anual de Administración de Empresas',
    categoria: 'CONGRESO',
    fecha: '2025-12-19',
    hora: '08:00 - 18:00',
    lugar: 'Centro de Convenciones',
    capacidad: '200 personas',
    descripcion: 'Congreso anual con ponencias sobre innovación empresarial, transformación digital y liderazgo ejecutivo.',
  },
  {
    id: 3,
    titulo: 'Seminario: Finanzas Corporativas y Análisis de Inversión',
    categoria: 'SEMINARIO',
    fecha: '2025-12-27',
    hora: '15:00 - 18:00',
    lugar: 'Sala Virtual (Online)',
    capacidad: 'Ilimitado',
    descripcion: 'Seminario sobre gestión financiera, evaluación de proyectos de inversión y estrategias de financiamiento empresarial.',
  },
];

// Historia institucional (línea de tiempo)
export const HISTORIA = [
  {
    id: 1,
    anio: '1999',
    titulo: 'Fundación del CADET',
    descripcion: 'Se establece el Colegio de Administradores de Empresas de Tarija con 45 socios fundadores, marcando un hito en la profesionalización de la gestión empresarial en el departamento.',
  },
  {
    id: 2,
    anio: '2005',
    titulo: 'Reconocimiento Legal',
    descripcion: 'Obtención de la personería jurídica y reconocimiento oficial por parte del gobierno departamental, consolidando nuestra legitimidad institucional.',
  },
  {
    id: 3,
    anio: '2012',
    titulo: 'Certificación de Calidad',
    descripcion: 'Implementación del sistema de certificación profesional, estableciendo estándares de excelencia para nuestros colegiados y fortaleciendo la confianza del sector empresarial.',
  },
  {
    id: 4,
    anio: '2018',
    titulo: 'Transformación Digital',
    descripcion: 'Lanzamiento de la Oficina Virtual, modernizando los procesos de colegiatura y brindando servicios digitales a toda la comunidad de administradores.',
  },
  {
    id: 5,
    anio: '2024',
    titulo: 'Expansión Regional',
    descripcion: 'Alcanzamos más de 300 socios activos y firmamos 40+ convenios con empresas e instituciones, consolidándonos como referente profesional en el sur de Bolivia.',
  },
];

// Requisitos de afiliación
export const REQUISITOS_AFILIACION = [
  {
    id: 1,
    titulo: 'Título Profesional',
    descripcion: 'Título en Provisión Nacional (Original y Copia legible)',
  },
  {
    id: 2,
    titulo: 'Documento de Identidad',
    descripcion: 'Cédula de Identidad vigente (Original y Copia)',
  },
  {
    id: 3,
    titulo: 'Certificado de Nacimiento',
    descripcion: 'Certificado de Nacimiento computarizado actualizado',
  },
  {
    id: 4,
    titulo: 'Fotografías',
    descripcion: 'Dos fotografías 4x4 fondo rojo (recientes)',
  },
  {
    id: 5,
    titulo: 'Curriculum Vitae',
    descripcion: 'Hoja de vida documentada en formato digital (PDF)',
  },
  {
    id: 6,
    titulo: 'Formulario RNI',
    descripcion: 'Formulario de Registro Nacional de Inscripción completado',
  },
];

// Planes de afiliación
export const PLANES_AFILIACION = [
  {
    id: 1,
    nombre: 'Básico',
    precio: 'Bs. 500',
    periodo: '/año',
    beneficios: [
      'Registro en el Directorio Público',
      'Certificado de Colegiatura',
      'Acceso a capacitaciones básicas',
      'Descuentos en convenios (10%)',
    ],
  },
  {
    id: 2,
    nombre: 'Profesional',
    precio: 'Bs. 800',
    periodo: '/año',
    beneficios: [
      'Todo lo incluido en Básico',
      'Perfil destacado en Directorio',
      'Acceso completo a capacitaciones',
      'Descuentos premium (20%)',
      'Certificaciones especializadas',
      'Asesoría profesional',
    ],
    destacado: true,
  },
  {
    id: 3,
    nombre: 'Corporativo',
    precio: 'Bs. 1,200',
    periodo: '/año',
    beneficios: [
      'Todo lo incluido en Profesional',
      'Perfil Premium con logo',
      'Capacitaciones exclusivas',
      'Descuentos máximos (30%)',
      'Consultoría personalizada',
      'Prioridad en eventos',
      'Membresía de red de negocios',
    ],
  },
];

// Pasos de colegiatura
export const PASOS_COLEGIATURA = [
  {
    id: 1,
    titulo: 'Solicitud de Ingreso',
    descripcion: 'Llena el formulario digital con tus datos profesionales.',
    icono: 'file-text',
  },
  {
    id: 2,
    titulo: 'Evaluación de Directorio',
    descripcion: 'La comisión de admisión revisará tus credenciales.',
    icono: 'clock',
  },
  {
    id: 3,
    titulo: 'Habilitación Digital',
    descripcion: 'Recibirás las credenciales de tu Oficina Virtual.',
    icono: 'link',
  },
  {
    id: 4,
    titulo: 'Aporte de Inscripción',
    descripcion: 'Realiza el pago de la matrícula y primera cuota.',
    icono: 'credit-card',
  },
  {
    id: 5,
    titulo: 'Juramento y RNI',
    descripcion: 'Acto de juramento y entrega de número de registro.',
    icono: 'check-circle',
  },
];

// Información de contacto
export const CONTACTO = {
  direccion: 'Calle Ingavi esq. Campero, Edificio CADET, Piso 2.',
  ciudad: 'Tarija, Bolivia',
  telefono: '+591 4-6644444',
  whatsapp: '+591 72988888',
  email: 'info@cadettarija.bo',
  emailSecretaria: 'secretaria@cadettarija.bo',
  horario: 'Lunes a Viernes, 8:00 - 12:00 / 14:30 - 18:30',
};

export default {
  STATS,
  SERVICES,
  DIRECTORIO_EJECUTIVO,
  INSTITUCION,
  NOTICIAS,
  EVENTOS,
  HISTORIA,
  PLANES_AFILIACION,
  REQUISITOS_AFILIACION,
  PLANES_AFILIACION,
  PASOS_COLEGIATURA,
  CONTACTO,
};
