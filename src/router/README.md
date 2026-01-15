# Router

Configuración de rutas de la aplicación.

## Estructura de Rutas Esperada

```
/ (público)
├── /directorio
├── /beneficios
├── /colegiatura
├── /noticias
│   └── /noticias/:slug
└── /login

/oficina-virtual (protegido - requiere auth)
├── /oficina-virtual/dashboard
├── /oficina-virtual/perfil
├── /oficina-virtual/credencial
├── /oficina-virtual/mis-beneficios
├── /oficina-virtual/documentos
└── /oficina-virtual/pagos

/admin (protegido - requiere rol admin)
├── /admin/socios
├── /admin/empresas
└── /admin/cms
```

## Archivos

- **index.tsx**: Configuración principal del router (React Router v6)
- **routes.tsx**: Definición de rutas
- **ProtectedRoute.tsx**: Componente para rutas privadas
- **guards.tsx**: Guards de autenticación y roles
