# Features

Esta carpeta contiene todos los módulos funcionales de la aplicación CADET, organizados por contexto de negocio.

## Estructura

### 📰 `/public` - Portal Público
Módulos visibles para usuarios no autenticados:
- **landing**: Página principal institucional con hero section, estadísticas y llamados a la acción
- **directorio**: Buscador de profesionales con filtros por especialidad y sector
- **beneficios**: Catálogo público del Club de Beneficios (empresas aliadas)
- **colegiatura**: Proceso de afiliación y formulario de pre-solicitud
- **noticias**: Blog institucional (eventos, seminarios, comunicados)

### 🔐 `/auth` - Autenticación
Sistema de login/registro:
- Login con email/password
- OAuth2 con Google
- Recuperación de contraseña
- Contexto de autenticación compartido

### 🏢 `/virtual-office` - Oficina Virtual
Área privada para socios autenticados:
- **dashboard**: Resumen de membresía y accesos rápidos
- **perfil**: Editor de perfil profesional (hoja de vida digital)
- **credencial**: Generador de tarjeta digital con QR
- **mis-beneficios**: Vista interna del catálogo de convenios
- **documentos**: Gestión de certificados y requisitos
- **pagos**: Historial financiero y descarga de facturas (mock data)

### 👨‍💼 `/admin` - Panel Administrativo
Herramientas de gestión interna:
- **socios**: CRUD de afiliados y revisión de solicitudes
- **empresas**: Administración del Club de Beneficios
- **cms**: Publicación de noticias y eventos

## Convenciones

Cada feature sigue esta estructura interna:
```
feature-name/
├── components/     # Componentes específicos del feature
├── hooks/          # Custom hooks del feature
├── types.ts        # Tipos TypeScript locales
├── utils.ts        # Utilidades específicas
└── index.tsx       # Página/Vista principal
```
