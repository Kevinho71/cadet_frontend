# Shared

Código compartido y reutilizable en toda la aplicación.

## Estructura

### `/components` - Componentes Compartidos
- **ui**: Componentes de interfaz base (botones, cards, modales) - Shadcn/UI
- **layout**: Componentes de estructura (header, footer, sidebar, navbar)
- **forms**: Inputs, validaciones y componentes de formularios reutilizables

### `/hooks` - Custom Hooks Globales
Hooks compartidos entre features:
- `useAuth`: Estado de autenticación
- `useDebounce`: Debouncing para búsquedas
- `useMediaQuery`: Breakpoints responsive
- `useFetch`: Wrapper de llamadas API

### `/utils` - Utilidades
Funciones helpers:
- `cn`: Merge de clases Tailwind (clsx + tailwind-merge)
- `formatters`: Formateo de fechas, moneda, texto
- `validators`: Validaciones comunes (email, CI, teléfono)

### `/constants` - Constantes
Valores fijos de la aplicación:
- API endpoints
- Rutas de navegación
- Configuraciones estáticas
- Enums (estados, roles, tipos)

### `/types` - TypeScript Types
Tipos e interfaces globales que reflejan la estructura de la base de datos:
- Entidades (Socio, Persona, PerfilSocio, etc.)
- DTOs de API
- Props compartidos

### `/api` - Cliente API
Configuración y servicios de comunicación con el backend:
- Cliente HTTP (Axios/Fetch)
- Interceptores (Auth, errores)
- Servicios por entidad

### `/context` - React Context
Contextos globales (fuera de features específicos):
- ThemeContext (si se usa dark mode)
- LayoutContext (estado de sidebar, etc.)

## Principios

- **Solo código verdaderamente compartido**: Si un componente se usa en un solo feature, pertenece a ese feature
- **No acoplamiento a features**: El código aquí no debe importar desde `/features`
- **Tipado fuerte**: Todo lo compartido debe estar correctamente tipado
