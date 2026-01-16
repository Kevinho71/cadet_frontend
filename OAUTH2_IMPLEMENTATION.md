# 🔐 Implementación OAuth2 - Frontend CADET

## ✅ Implementación Completa

La autenticación OAuth2 con Google ha sido implementada exitosamente en el sistema CADET.

---

## 📁 Archivos Creados/Modificados

### ✨ Nuevos Archivos

1. **`.env`** - Configuración de credenciales OAuth2
   - `VITE_GOOGLE_CLIENT_ID`
   - `VITE_GOOGLE_CLIENT_SECRET`
   - `VITE_JWT_SECRET`

2. **`src/features/auth/login/OAuth2CallbackPage.tsx`**
   - Página que procesa el callback de Google
   - Extrae parámetros de la URL (token, email, personaId, isNewUser, error)
   - Redirige según el rol del usuario

3. **`src/features/auth/hooks/useAuth.ts`**
   - Hook personalizado para manejar autenticación
   - Funciones: `login`, `logout`, `hasRole`, `isAdmin`, `isSocio`

4. **`src/features/auth/components/ProtectedRoute.tsx`**
   - Componente para proteger rutas según autenticación y rol
   - Redirige automáticamente según el rol del usuario

5. **`src/features/admin/dashboard/AdminDashboardPage.tsx`**
   - Dashboard para usuarios con rol `ROLE_ADMIN`

6. **`src/features/virtual-office/dashboard/SocioDashboardPage.tsx`**
   - Dashboard para usuarios con rol `ROLE_SOCIO`

### 🔄 Archivos Modificados

1. **`src/shared/api/authService.ts`**
   - ✅ Agregado `loginWithGoogle()` - Redirige a OAuth2
   - ✅ Agregado `handleOAuth2Callback()` - Procesa callback
   - ✅ Agregado `getUserRoles()` - Obtiene roles del backend
   - ✅ Agregado `hasRole()` - Verifica rol específico
   - ✅ Actualizado almacenamiento de tokens

2. **`src/shared/types/api.types.ts`**
   - ✅ Agregada interfaz `OAuth2CallbackParams`
   - ✅ Agregada interfaz `OAuth2User`

3. **`src/features/auth/login/LoginPage.tsx`**
   - ✅ Conectado botón de Google con `authService.loginWithGoogle()`
   - ✅ Agregado manejo de loading y errores
   - ✅ Implementada redirección según rol después del login tradicional

4. **`src/shared/constants/routes.ts`**
   - ✅ Agregada ruta `OAUTH2_CALLBACK`
   - ✅ Agregada ruta `ADMIN_DASHBOARD`
   - ✅ Agregada ruta `DASHBOARD` (socio)

5. **`src/App.tsx`**
   - ✅ Agregada ruta `/oauth2/callback`
   - ✅ Agregadas rutas protegidas para admin y socio
   - ✅ Implementado `ProtectedRoute` con verificación de roles

---

## 🔄 Flujo de Autenticación OAuth2

### 1️⃣ Usuario hace clic en "Iniciar Sesión con Google"

```typescript
// En LoginPage.tsx
const handleGoogleLogin = () => {
  authService.loginWithGoogle(); // Redirige a: http://localhost:8080/oauth2/authorization/google
};
```

### 2️⃣ Backend procesa y redirige

El backend de Spring Boot:
- Redirige a Google para autorización
- Usuario autoriza en Google
- Google redirige de vuelta al backend
- Backend procesa y redirige al frontend: `http://localhost:3000/oauth2/callback`

### 3️⃣ Frontend procesa callback

La página `OAuth2CallbackPage` extrae parámetros:

#### ✅ Caso Exitoso
```
http://localhost:3000/oauth2/callback?token=xxx&personaId=123&email=user@example.com&isNewUser=false
```

**Parámetros:**
- `token` - JWT token del backend
- `personaId` - ID de la persona
- `email` - Correo del usuario
- `isNewUser` - `true` si es primera vez con Google

#### ❌ Caso Error
```
http://localhost:3000/oauth2/callback?error=No%20existe%20una%20cuenta%20registrada
```

**Parámetro:**
- `error` - Mensaje de error

### 4️⃣ Redirección según rol

Después de obtener roles del backend:
- `ROLE_ADMIN` → `/admin/dashboard`
- `ROLE_SOCIO` → `/oficina-virtual/dashboard`
- Sin rol válido → `/` (home)

---

## 🎯 Uso en Componentes

### Verificar autenticación

```typescript
import { useAuth } from '@/features/auth/hooks/useAuth';

function MyComponent() {
  const { isAuthenticated, roles, isAdmin, isSocio } = useAuth();

  if (!isAuthenticated) {
    return <div>Por favor inicia sesión</div>;
  }

  return (
    <div>
      {isAdmin() && <AdminPanel />}
      {isSocio() && <SocioPanel />}
    </div>
  );
}
```

### Proteger rutas

```typescript
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';

// Ruta solo para admins
<Route 
  path="/admin/dashboard" 
  element={
    <ProtectedRoute requiredRole="ROLE_ADMIN">
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>

// Ruta solo para socios
<Route 
  path="/socio/dashboard" 
  element={
    <ProtectedRoute requiredRole="ROLE_SOCIO">
      <SocioDashboard />
    </ProtectedRoute>
  } 
/>
```

### Login tradicional con roles

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const response = await authService.login({
    username: email,
    password: password,
  });

  const roles = response.user.roles.map(role => role.nombre);
  
  if (roles.includes('ROLE_ADMIN')) {
    navigate('/admin/dashboard');
  } else if (roles.includes('ROLE_SOCIO')) {
    navigate('/oficina-virtual/dashboard');
  }
};
```

---

## 💾 Datos en LocalStorage

El sistema guarda los siguientes datos:

```javascript
localStorage.setItem('authToken', token);        // JWT token
localStorage.setItem('userEmail', email);        // Email del usuario
localStorage.setItem('personaId', personaId);    // ID de persona
localStorage.setItem('userRoles', JSON.stringify(roles)); // Array de roles
```

---

## 🧪 Casos de Prueba

### Caso 1: Usuario Recurrente (Ya usó Google antes)
1. Usuario hace clic en "Iniciar Sesión con Google"
2. Se autentica en Google
3. Callback recibe: `isNewUser=false`
4. Se redirige según rol

### Caso 2: Primera vez con Google (Email existe en BD)
1. Usuario hace clic en "Iniciar Sesión con Google"
2. Se autentica en Google
3. Callback recibe: `isNewUser=true`
4. Se muestra mensaje de vinculación exitosa
5. Se redirige según rol

### Caso 3: Email No Registrado
1. Usuario hace clic en "Iniciar Sesión con Google"
2. Se autentica en Google
3. Callback recibe: `error=No existe una cuenta registrada...`
4. Se muestra mensaje de error
5. Botón para volver al login

---

## 🔑 Variables de Entorno

Archivo `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_GOOGLE_CLIENT_ID=1013435888720-b4kf9qkiv2bn551eido00mcq3c135gk8.apps.googleusercontent.com
VITE_GOOGLE_CLIENT_SECRET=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
VITE_JWT_SECRET=VFJJQ0FNUEVPTiMxMjNrZXZpbmFkeTIwMDNHYXllbHF1ZWxvbGVhJA==
```

⚠️ **Importante:** El archivo `.env` debe estar en `.gitignore`

---

## 🚀 Cómo Probar

### 1. Iniciar el Backend
```bash
# En el proyecto backend (Spring Boot)
mvn spring-boot:run
```

### 2. Iniciar el Frontend
```bash
# En el proyecto frontend
npm install  # Si es la primera vez
npm run dev
```

### 3. Abrir en el navegador
```
http://localhost:3000/login
```

### 4. Probar OAuth2
1. Hacer clic en "Iniciar Sesión con Google"
2. Seleccionar cuenta de Google
3. Verificar redirección según rol

---

## 📋 Checklist de Verificación

- [x] ✅ Archivo `.env` con credenciales
- [x] ✅ Botón de Google conectado
- [x] ✅ Página de callback creada
- [x] ✅ Manejo de casos de éxito y error
- [x] ✅ Redirección según roles (ADMIN/SOCIO)
- [x] ✅ Protección de rutas por rol
- [x] ✅ Dashboards para admin y socio
- [x] ✅ Hook `useAuth` para verificación
- [x] ✅ Almacenamiento en localStorage
- [x] ✅ Manejo de token JWT

---

## 🔧 Troubleshooting

### Error: "No redirige después del callback"
**Solución:** Verificar que la URL de callback en el backend sea `http://localhost:3000/oauth2/callback`

### Error: "Token inválido"
**Solución:** Verificar que el token se esté enviando en el header:
```typescript
headers: { Authorization: `Bearer ${token}` }
```

### Error: "Roles no se cargan"
**Solución:** Verificar que el endpoint `/api/auth/me` retorne los roles en el formato correcto

### Error: "Google no redirige"
**Solución:** Verificar configuración en Google Cloud Console:
- URL de redirección autorizada: `http://localhost:8080/login/oauth2/code/google`

---

## 📞 Soporte

Si encuentras problemas:
1. Revisar la consola del navegador (F12)
2. Revisar logs del backend
3. Verificar que las URLs coincidan (frontend y backend)
4. Verificar que las credenciales de Google estén correctas

---

## 🎉 ¡Implementación Completa!

El sistema OAuth2 está completamente funcional e integrado con el manejo de roles (ROLE_ADMIN y ROLE_SOCIO).
