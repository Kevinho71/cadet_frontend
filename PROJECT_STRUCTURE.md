# Estructura del Proyecto CADET Frontend

## 📁 Arquitectura General

```
CADET-FRONTEND/
│
├── 📂 database/                    # Scripts SQL de referencia
│   ├── schema_completo.sql
│   ├── inserts.sql
│   └── clean_db.sql
│
├── 📂 public/                      # Assets estáticos
│
├── 📂 src/
│   │
│   ├── 📂 features/                # Módulos funcionales (Feature-First)
│   │   │
│   │   ├── 📂 public/              # Portal Público
│   │   │   ├── 📂 landing/         # Landing page institucional
│   │   │   │   ├── components/
│   │   │   │   ├── sections/       # Hero, Estadísticas, Testimonios
│   │   │   │   └── hooks/
│   │   │   ├── 📂 directorio/      # Buscador de profesionales
│   │   │   ├── 📂 beneficios/      # Club de beneficios público
│   │   │   ├── 📂 colegiatura/     # Proceso de afiliación
│   │   │   └── 📂 noticias/        # Blog institucional
│   │   │
│   │   ├── 📂 auth/                # Autenticación
│   │   │   ├── components/         # LoginForm, GoogleButton
│   │   │   ├── hooks/              # useAuth, useLogin
│   │   │   └── context/            # AuthContext
│   │   │
│   │   ├── 📂 virtual-office/      # Oficina Virtual (Área Privada)
│   │   │   ├── 📂 dashboard/       # Resumen de membresía
│   │   │   ├── 📂 perfil/          # Editor de perfil profesional
│   │   │   ├── 📂 credencial/      # Tarjeta digital con QR
│   │   │   ├── 📂 mis-beneficios/  # Beneficios del socio
│   │   │   ├── 📂 documentos/      # Gestión de documentos
│   │   │   └── 📂 pagos/           # Historial de pagos (mock)
│   │   │
│   │   └── 📂 admin/               # Panel Administrativo
│   │       ├── 📂 socios/          # CRUD de afiliados
│   │       ├── 📂 empresas/        # Gestión de empresas aliadas
│   │       └── 📂 cms/             # CMS de noticias/eventos
│   │
│   ├── 📂 shared/                  # Código compartido
│   │   ├── 📂 components/
│   │   │   ├── ui/                 # Shadcn/UI components
│   │   │   ├── layout/             # Header, Footer, Sidebar
│   │   │   └── forms/              # Form components
│   │   ├── 📂 hooks/               # Custom hooks globales
│   │   ├── 📂 utils/               # Helpers (cn, formatters)
│   │   ├── 📂 constants/           # Constantes globales
│   │   ├── 📂 types/               # TypeScript types/interfaces
│   │   ├── 📂 api/                 # Cliente HTTP
│   │   └── 📂 context/             # Contextos globales
│   │
│   ├── 📂 router/                  # Configuración de rutas
│   ├── 📂 config/                  # Configuración de la app
│   ├── 📂 mocks/                   # Datos de prueba
│   │
│   ├── App.tsx                     # Componente raíz
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Estilos globales
│
├── components.json                 # Config de Shadcn/UI
├── tailwind.config.js              # Config de Tailwind
└── package.json
```

## 🎯 Principios de Organización

### 1. Feature-First Architecture
Cada funcionalidad es auto-contenida con sus componentes, hooks y lógica.

### 2. Separación por Contexto de Negocio
- **public**: Usuario no autenticado
- **auth**: Sistema de autenticación
- **virtual-office**: Socio autenticado
- **admin**: Personal administrativo

### 3. Shared Solo para Código Verdaderamente Compartido
Si un componente se usa en un solo feature, vive en ese feature.

### 4. Escalabilidad
Fácil añadir nuevos features o sub-módulos sin afectar el código existente.

## 🗂️ Convención de Carpetas por Feature

Cada feature/sub-feature sigue:
```
feature-name/
├── components/         # Componentes locales
├── hooks/              # Custom hooks locales
├── types.ts            # Tipos específicos
├── utils.ts            # Utilidades específicas
└── index.tsx           # Página principal o barrel export
```

## 🔗 Mapeo con Base de Datos

### Portal Público
- **Landing**: `estadisticas_publicas`
- **Directorio**: `perfil_socio`, `socio_especialidades`, `socio_sectores`
- **Beneficios**: `catalogo`, `imagencatalogo`
- **Noticias**: `publicaciones`, `publicacion_imagenes`

### Oficina Virtual
- **Dashboard**: `socio`, `pagos`
- **Perfil**: `perfil_socio`, `formacion`, `certificaciones`, `socio_idiomas`
- **Credencial**: `socio` (qr, linkqr, imagen)
- **Documentos**: `documentos`
- **Pagos**: `pagos`

### Admin
- **Socios**: `socio`, `persona`, `usuario`
- **Empresas**: `catalogo`
- **CMS**: `publicaciones`

## 🚀 Próximos Pasos

1. ✅ Estructura de carpetas creada
2. ⏳ Configuración de Tailwind y Shadcn/UI
3. ⏳ Configuración de React Router
4. ⏳ Creación de tipos TypeScript basados en BD
5. ⏳ Implementación de mocks
6. ⏳ Desarrollo de componentes UI base
7. ⏳ Implementación de features
