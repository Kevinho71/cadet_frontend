# 📚 GUÍA DE ENDPOINTS PARA CATÁLOGOS DEL PERFIL DE SOCIO

## 📋 Descripción

Esta guía contiene todos los endpoints necesarios para obtener los catálogos que el socio necesita al crear o editar su perfil: **Sectores**, **Servicios**, **Especialidades** e **Idiomas**.

---

## 🎯 ENDPOINTS PARA OBTENER DATOS

### 1. 🏢 SECTORES

#### **GET** `/api/sectores`
Obtiene todos los sectores disponibles.

**URL:**
```
http://localhost:8080/api/sectores
```

**Headers:**
```
(No requiere autenticación - endpoint público)
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Tecnología de la Información",
    "descripcion": "Desarrollo de software, consultoría IT, etc.",
    "estado": 1
  },
  {
    "id": 2,
    "nombre": "Construcción",
    "descripcion": "Construcción civil, arquitectura, etc.",
    "estado": 1
  },
  {
    "id": 3,
    "nombre": "Salud",
    "descripcion": "Servicios médicos y de salud",
    "estado": 1
  }
]
```

#### **GET** `/api/sectores/estado/{estado}`
Obtiene sectores filtrados por estado (1 = activos, 0 = inactivos).

**URL:**
```
http://localhost:8080/api/sectores/estado/1
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Tecnología de la Información",
    "descripcion": "Desarrollo de software, consultoría IT, etc.",
    "estado": 1
  }
]
```

---

### 2. 🛠️ SERVICIOS

#### **GET** `/api/servicios`
Obtiene todos los servicios disponibles.

**URL:**
```
http://localhost:8080/api/servicios
```

**Headers:**
```
(No requiere autenticación - endpoint público)
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Consultoría",
    "descripcion": "Servicios de consultoría especializada",
    "estado": 1
  },
  {
    "id": 2,
    "nombre": "Desarrollo de Software",
    "descripcion": "Desarrollo de aplicaciones web y móviles",
    "estado": 1
  },
  {
    "id": 3,
    "nombre": "Capacitación",
    "descripcion": "Cursos y talleres de capacitación",
    "estado": 1
  }
]
```

#### **GET** `/api/servicios/estado/{estado}`
Obtiene servicios filtrados por estado.

**URL:**
```
http://localhost:8080/api/servicios/estado/1
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Consultoría",
    "descripcion": "Servicios de consultoría especializada",
    "estado": 1
  }
]
```

---

### 3. 🎓 ESPECIALIDADES

#### **GET** `/api/especialidades`
Obtiene todas las especialidades disponibles.

**URL:**
```
http://localhost:8080/api/especialidades
```

**Headers:**
```
(No requiere autenticación - endpoint público)
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Desarrollo Web",
    "descripcion": "Frontend, Backend, Full Stack",
    "estado": 1
  },
  {
    "id": 2,
    "nombre": "Inteligencia Artificial",
    "descripcion": "Machine Learning, Deep Learning",
    "estado": 1
  },
  {
    "id": 3,
    "nombre": "Ciberseguridad",
    "descripcion": "Seguridad informática y análisis de vulnerabilidades",
    "estado": 1
  }
]
```

#### **GET** `/api/especialidades/estado/{estado}`
Obtiene especialidades filtradas por estado.

**URL:**
```
http://localhost:8080/api/especialidades/estado/1
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Desarrollo Web",
    "descripcion": "Frontend, Backend, Full Stack",
    "estado": 1
  }
]
```

---

### 4. 🌍 IDIOMAS

#### **GET** `/api/idiomas`
Obtiene todos los idiomas disponibles.

**URL:**
```
http://localhost:8080/api/idiomas
```

**Headers:**
```
(No requiere autenticación - endpoint público)
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Español",
    "codigo": "es",
    "estado": 1
  },
  {
    "id": 2,
    "nombre": "Inglés",
    "codigo": "en",
    "estado": 1
  },
  {
    "id": 3,
    "nombre": "Portugués",
    "codigo": "pt",
    "estado": 1
  },
  {
    "id": 4,
    "nombre": "Francés",
    "codigo": "fr",
    "estado": 1
  }
]
```

#### **GET** `/api/idiomas/estado/{estado}`
Obtiene idiomas filtrados por estado.

**URL:**
```
http://localhost:8080/api/idiomas/estado/1
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Español",
    "codigo": "es",
    "estado": 1
  }
]
```

---

## 📊 RESUMEN DE ENDPOINTS

| Catálogo | Endpoint | Método | Descripción |
|----------|----------|--------|-------------|
| **Sectores** | `/api/sectores` | GET | Obtener todos los sectores |
| **Sectores** | `/api/sectores/estado/1` | GET | Obtener sectores activos |
| **Servicios** | `/api/servicios` | GET | Obtener todos los servicios |
| **Servicios** | `/api/servicios/estado/1` | GET | Obtener servicios activos |
| **Especialidades** | `/api/especialidades` | GET | Obtener todas las especialidades |
| **Especialidades** | `/api/especialidades/estado/1` | GET | Obtener especialidades activas |
| **Idiomas** | `/api/idiomas` | GET | Obtener todos los idiomas |
| **Idiomas** | `/api/idiomas/estado/1` | GET | Obtener idiomas activos |

---

## 🎯 FLUJO RECOMENDADO PARA EL FRONTEND

### Al cargar formulario de perfil:

1. **Obtener sectores activos:**
   ```
   GET /api/sectores/estado/1
   ```

2. **Obtener servicios activos:**
   ```
   GET /api/servicios/estado/1
   ```

3. **Obtener especialidades activas:**
   ```
   GET /api/especialidades/estado/1
   ```

4. **Obtener idiomas activos:**
   ```
   GET /api/idiomas/estado/1
   ```

5. **Poblar dropdowns/selects** con los datos obtenidos

6. **Cuando el usuario seleccione opciones:**
   - Guardar solo los **IDs** de las selecciones
   - Ejemplo: `[1, 3, 5]` para sectores seleccionados

---

## 📝 EJEMPLO DE USO EN CREACIÓN DE PERFIL

### Paso 1: Obtener catálogos
```javascript
// Frontend hace estas llamadas al cargar el formulario
const sectores = await fetch('http://localhost:8080/api/sectores/estado/1')
const servicios = await fetch('http://localhost:8080/api/servicios/estado/1')
const especialidades = await fetch('http://localhost:8080/api/especialidades/estado/1')
const idiomas = await fetch('http://localhost:8080/api/idiomas/estado/1')
```

### Paso 2: Usuario selecciona opciones
```
Usuario selecciona:
- Sectores: Tecnología de la Información (id: 1)
- Servicios: Consultoría (id: 1), Desarrollo de Software (id: 2)
- Especialidades: Desarrollo Web (id: 1), IA (id: 2)
- Idiomas: Español (id: 1, nivel: Nativo), Inglés (id: 2, nivel: Avanzado)
```

### Paso 3: Enviar al backend (POST /api/perfiles)
```json
{
  "socioId": 5,
  "tituloProfesional": "Ingeniero de Software",
  "anosExperiencia": 8,
  "descripcionProfesional": "...",
  "sectorIds": [1],
  "servicioIds": [1, 2],
  "especialidadIds": [1, 2],
  "idiomas": [
    {
      "idiomaId": 1,
      "nivelDominio": "Nativo"
    },
    {
      "idiomaId": 2,
      "nivelDominio": "Avanzado"
    }
  ]
}
```

---

## 🔍 OBTENER UN ELEMENTO ESPECÍFICO

Si necesitas obtener un elemento por su ID:

### Sector específico
```
GET /api/sectores/{id}
```

### Servicio específico
```
GET /api/servicios/{id}
```

### Especialidad específica
```
GET /api/especialidades/{id}
```

### Idioma específico
```
GET /api/idiomas/{id}
```

**Ejemplo:**
```
GET http://localhost:8080/api/sectores/1
```

**Response 200 OK:**
```json
{
  "id": 1,
  "nombre": "Tecnología de la Información",
  "descripcion": "Desarrollo de software, consultoría IT, etc.",
  "estado": 1
}
```

---

## 🧪 PRUEBAS EN POSTMAN

### Colección recomendada:

```
📁 CADET - Catálogos
  📂 Sectores
    ↳ GET Listar todos los sectores
    ↳ GET Listar sectores activos
    ↳ GET Obtener sector por ID
  📂 Servicios
    ↳ GET Listar todos los servicios
    ↳ GET Listar servicios activos
    ↳ GET Obtener servicio por ID
  📂 Especialidades
    ↳ GET Listar todas las especialidades
    ↳ GET Listar especialidades activas
    ↳ GET Obtener especialidad por ID
  📂 Idiomas
    ↳ GET Listar todos los idiomas
    ↳ GET Listar idiomas activos
    ↳ GET Obtener idioma por ID
```

---

## ⚠️ NOTAS IMPORTANTES

1. **Estado:**
   - `1` = Activo (se muestra al usuario)
   - `0` = Inactivo (no se muestra)

2. **Recomendación:**
   - Usar `/estado/1` para obtener solo opciones activas
   - Evita mostrar opciones inactivas al usuario

3. **Performance:**
   - Cachear los catálogos en el frontend
   - No hacer llamadas en cada render
   - Recargar solo cuando sea necesario

4. **Idiomas:**
   - El campo `codigo` es el código ISO del idioma (es, en, pt, fr)
   - El campo `nombre` es el nombre completo del idioma

5. **Idiomas en perfil:**
   - Se envía un array con `idiomaId` y `nivelDominio`
   - Niveles comunes: "Básico", "Intermedio", "Avanzado", "Nativo"

---

## 📋 CHECKLIST PARA EL FRONTEND

- [ ] Implementar llamadas a los 4 endpoints de catálogos
- [ ] Cachear respuestas de catálogos
- [ ] Poblar dropdowns/selects con los datos
- [ ] Permitir selección múltiple en sectores, servicios, especialidades
- [ ] Para idiomas, permitir seleccionar idioma + nivel de dominio
- [ ] Guardar solo IDs de las selecciones
- [ ] Enviar formato correcto al crear/actualizar perfil
- [ ] Manejar estados de carga y errores
- [ ] Mostrar solo opciones con estado = 1 (activos)

---

## 🎨 EJEMPLO DE UI RECOMENDADA

### Sectores (Multi-select)
```
[x] Tecnología de la Información
[ ] Construcción
[x] Salud
[ ] Educación
```

### Servicios (Multi-select)
```
[x] Consultoría
[x] Desarrollo de Software
[ ] Capacitación
```

### Especialidades (Multi-select)
```
[x] Desarrollo Web
[x] Inteligencia Artificial
[ ] Ciberseguridad
```

### Idiomas (Select + Input nivel)
```
Idioma 1: [Español ▼]  Nivel: [Nativo ▼]
Idioma 2: [Inglés  ▼]  Nivel: [Avanzado ▼]
[+ Agregar idioma]
```

---

## 💡 TIPS DE IMPLEMENTACIÓN

1. **Cargar catálogos al inicio:**
   ```javascript
   useEffect(() => {
     loadCatalogs();
   }, []);
   ```

2. **Guardar en estado global:**
   ```javascript
   const [sectores, setSectores] = useState([]);
   const [servicios, setServicios] = useState([]);
   const [especialidades, setEspecialidades] = useState([]);
   const [idiomas, setIdiomas] = useState([]);
   ```

3. **Manejar selecciones:**
   ```javascript
   const [selectedSectorIds, setSelectedSectorIds] = useState([]);
   const [selectedServicioIds, setSelectedServicioIds] = useState([]);
   const [selectedEspecialidadIds, setSelectedEspecialidadIds] = useState([]);
   const [selectedIdiomas, setSelectedIdiomas] = useState([]);
   ```

4. **Formato para enviar:**
   ```javascript
   const perfilData = {
     ...otrosCampos,
     sectorIds: selectedSectorIds,
     servicioIds: selectedServicioIds,
     especialidadIds: selectedEspecialidadIds,
     idiomas: selectedIdiomas.map(i => ({
       idiomaId: i.id,
       nivelDominio: i.nivel
     }))
   };
   ```

---

**Documento creado:** Enero 15, 2026  
**Versión:** 1.0
