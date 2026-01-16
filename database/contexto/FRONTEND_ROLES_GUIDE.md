# 📋 INSTRUCCIONES PARA EL FRONTEND - GESTIÓN DE ROLES

## 🔑 INFORMACIÓN CRÍTICA

Los **roles están dentro del JWT token**, no necesitas hacer otra llamada para obtenerlos.

---

## 📦 ESTRUCTURA DEL TOKEN JWT

Cuando el backend genera el token (tanto para login tradicional como OAuth2), incluye esta información:

```
JWT Token contiene:
├─ personaId: 123
├─ email: "usuario@example.com"
├─ roles: "ROLE_ADMIN,ROLE_SOCIO"  ⬅️ AQUÍ ESTÁN LOS ROLES
├─ sub: "usuario@example.com"
├─ iat: 1736977328
└─ exp: 1737063728
```

---

## 🔄 FLUJO PARA LOGIN TRADICIONAL

### 1. Usuario hace login
```
POST /api/auth/login
Body: { username, password }
```

### 2. Backend responde
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJwZXJzb25hSWQiOjEyMy...",
  "email": "usuario@example.com",
  "personaId": 123,
  "username": "cadet"
}
```

### 3. Frontend debe:
1. **Guardar el token** (localStorage, sessionStorage, o cookie)
2. **Decodificar el JWT** usando una librería como `jwt-decode`
3. **Extraer los claims del payload:**
   - `personaId`: ID de la persona
   - `email`: Correo electrónico
   - `roles`: String con roles separados por coma (`"ROLE_ADMIN,ROLE_SOCIO"`)
4. **Parsear los roles** dividiendo por coma: `roles.split(',')`
5. **Usar los roles para lógica de permisos**

---

## 🔄 FLUJO PARA LOGIN CON GOOGLE (OAuth2)

### 1. Usuario hace clic en "Login con Google"
```
Frontend redirige a:
GET /oauth2/authorization/google
```

### 2. Backend procesa y redirige al callback
```
http://localhost:3000/oauth2/callback?token=xxx&personaId=123&email=user@gmail.com&isNewUser=false
```

### 3. Frontend debe:
1. **Capturar el parámetro `token` de la URL**
2. **Guardar el token** (localStorage, sessionStorage, o cookie)
3. **Decodificar el JWT** exactamente igual que en login tradicional
4. **Extraer los roles del payload** del token
5. **Parsear y usar los roles**

---

## 📊 CÓMO DECODIFICAR EL TOKEN (Instrucciones generales)

### Librería recomendada:
- **jwt-decode** (JavaScript/TypeScript)
- No valida el token, solo lo decodifica
- Suficiente para leer los claims

### Proceso:
1. Instalar librería de decodificación JWT
2. Decodificar el token para obtener el payload
3. Leer el campo `roles` del payload
4. Dividir por coma: `roles.split(',')` → `["ROLE_ADMIN", "ROLE_SOCIO"]`
5. Guardar en el estado de la aplicación

### Ejemplo conceptual del payload decodificado:
```json
{
  "personaId": 123,
  "email": "usuario@example.com",
  "roles": "ROLE_ADMIN,ROLE_SOCIO",
  "sub": "usuario@example.com",
  "iat": 1736977328,
  "exp": 1737063728
}
```

---

## 🔐 VALIDACIÓN DEL TOKEN (Opcional)

Si necesitas **validar que el token sigue siendo válido**, puedes usar:

```
POST /api/auth/validate
Headers: Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "valid": true,
  "email": "usuario@example.com",
  "personaId": 123
}
```

**Nota:** Este endpoint NO devuelve los roles, solo valida el token.

---

## 👤 OBTENER INFO DEL USUARIO (Opcional)

Si necesitas **información adicional del usuario actual**:

```
GET /api/auth/me
Headers: Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "email": "usuario@example.com",
  "personaId": 123
}
```

**Nota:** Este endpoint tampoco devuelve los roles directamente.

---

## ✅ RESUMEN - DÓNDE ESTÁN LOS ROLES

| Fuente | ¿Contiene roles? | ¿Cuándo usar? |
|--------|------------------|---------------|
| **JWT Token decodificado** | ✅ SÍ (claim `roles`) | **SIEMPRE - Es la fuente principal** |
| Response de `/api/auth/login` | ❌ No | Solo para obtener el token |
| Response de OAuth2 callback | ❌ No (solo en URL params) | Solo para obtener el token |
| `/api/auth/validate` | ❌ No | Solo para validar token |
| `/api/auth/me` | ❌ No | Solo para info básica |

---

## 🎯 FLUJO COMPLETO RECOMENDADO PARA FRONTEND

### Al hacer login (tradicional o OAuth2):

1. **Obtener el token** de la respuesta o URL params
2. **Guardar el token** en storage
3. **Decodificar el JWT inmediatamente**
4. **Extraer del payload:**
   ```
   - personaId
   - email
   - roles (string separado por comas)
   ```
5. **Parsear roles:**
   ```
   roles.split(',') → ["ROLE_ADMIN", "ROLE_SOCIO"]
   ```
6. **Guardar en estado global** (Redux, Context, Zustand, etc.):
   ```
   {
     token: "eyJhbGc...",
     personaId: 123,
     email: "usuario@example.com",
     roles: ["ROLE_ADMIN", "ROLE_SOCIO"]
   }
   ```

### Para verificar permisos:

```javascript
// Verificar si tiene un rol específico
roles.includes("ROLE_ADMIN")

// Verificar si tiene alguno de varios roles
roles.some(role => ["ROLE_ADMIN", "ROLE_SOCIO"].includes(role))
```

---

## 🔄 RENOVACIÓN DEL TOKEN

**Importante:** El token expira en **24 horas** (claim `exp` en el payload).

### Opciones:
1. **Antes de expirar:** Implementar refresh token (no está implementado actualmente)
2. **Cuando expire:** Pedir al usuario que haga login nuevamente
3. **Validar periódicamente:** Usar `/api/auth/validate` para verificar si sigue válido

---

## ⚠️ ERRORES COMUNES A EVITAR

❌ **NO hagas:** Llamada adicional al backend para obtener roles  
✅ **HAZ:** Decodifica el JWT y lee el claim `roles`

❌ **NO hagas:** Guardar solo el token sin decodificarlo  
✅ **HAZ:** Decodifica inmediatamente después de recibirlo

❌ **NO hagas:** Confiar en parámetros de URL para roles  
✅ **HAZ:** Confía solo en el contenido del JWT decodificado

❌ **NO hagas:** Usar `/api/auth/me` para obtener roles  
✅ **HAZ:** Úsalo solo para validación adicional si es necesario

---

## 🔐 SEGURIDAD

1. **Nunca guardes el token en lugares inseguros** (variables globales, localStorage sin cuidado)
2. **Siempre envía el token como:** `Authorization: Bearer {token}`
3. **Verifica la expiración** del token antes de usarlo
4. **Si el token expira:** Redirige al login
5. **Los roles en el JWT son seguros** porque están firmados por el backend

---

## 📋 CHECKLIST PARA EL FRONTEND

- [ ] Librería para decodificar JWT instalada
- [ ] Función para decodificar el token
- [ ] Función para parsear roles (split por coma)
- [ ] Estado global para guardar: token, personaId, email, roles
- [ ] Lógica para verificar roles específicos
- [ ] Manejo de token expirado (redirect a login)
- [ ] Envío del token en headers: `Authorization: Bearer {token}`
- [ ] Logout que limpia el token y roles del estado

---

## 💡 RESUMEN EN 3 PASOS

1. **Obtener token** → De la respuesta de login o URL params de OAuth2
2. **Decodificar JWT** → Usar librería jwt-decode
3. **Extraer roles** → Leer claim `roles`, hacer split(','), guardar en estado

**Los roles NO vienen en un endpoint separado, están dentro del token JWT.**

---

## 🔄 ARQUITECTURA DEL SISTEMA

### Tablas relacionadas:
```
persona (id, email, nombre)
   ↓
   ├─ usuario (fk_persona, username, password)
   │    └─ usuarios_roles → ROLES (ROLE_ADMIN, ROLE_SOCIO, etc.)
   │
   └─ usuario_social (fk_persona, provider, provider_id)
        └─ Solo registra vinculación OAuth2, NO tiene roles
```

### Flujo de autenticación:

**Login tradicional:**
```
1. POST /api/auth/login → Valida username/password
2. Busca usuario en tabla `usuario`
3. Lee roles de `usuarios_roles`
4. Genera JWT con roles incluidos
5. Devuelve token
```

**Login con Google:**
```
1. GET /oauth2/authorization/google → Redirige a Google
2. Google autentica y redirige al backend
3. Backend obtiene email de Google
4. Busca persona por email
5. Busca usuario tradicional asociado a esa persona
6. Lee roles del usuario tradicional
7. Genera JWT con roles incluidos
8. Crea/actualiza registro en usuario_social
9. Redirige al frontend con token
```

---

## ❓ PREGUNTAS FRECUENTES

### ¿Por qué los roles no están en la respuesta del login?
Porque ya están dentro del JWT token. Decodificar el token es más seguro que enviar los roles por separado.

### ¿Puedo confiar en los roles del JWT?
Sí, el JWT está firmado por el backend con una clave secreta. Si alguien modifica los roles, la firma no coincidirá y el token será inválido.

### ¿Qué pasa si un usuario OAuth2 no tiene usuario tradicional?
El sistema asigna `ROLE_SOCIO` por defecto. Pero según el flujo de CADET, **siempre debe existir un usuario tradicional primero**.

### ¿Cómo actualizo los roles de un usuario?
Los roles se gestionan en la tabla `usuarios_roles`. Cuando el usuario haga login nuevamente, el nuevo token tendrá los roles actualizados.

### ¿El token se renueva automáticamente?
No, actualmente el token expira en 24 horas y el usuario debe hacer login nuevamente. Refresh tokens no están implementados.

---

**Documento actualizado:** Enero 15, 2026  
**Versión:** 1.0
