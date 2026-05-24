# AGENTS.md — TaskManager Web

## 1. Contexto del proyecto

TaskManager Web es una aplicación Web para la gestión de tareas personales. El sistema debe permitir que los usuarios se registren, inicien sesión y administren sus propias tareas mediante operaciones CRUD: crear, consultar, editar, eliminar y clasificar tareas por categorías.

La aplicación debe hacer uso de una infraestructura de servicios Web basada en una arquitectura por capas:

- Frontend / Cliente
- Servicios Web mediante API REST
- Persistencia de datos en base de datos relacional
- Capa de seguridad con autenticación, autorización y validación de datos

El objetivo principal es construir una aplicación funcional, clara y escalable que separe correctamente la interfaz, la lógica del sistema, los servicios Web y la base de datos.

---

## 2. Stack tecnológico recomendado

### Frontend

- React
- JavaScript o TypeScript
- HTML5
- CSS3
- Tailwind CSS o CSS modular
- Fetch API o Axios para consumir servicios REST

### Backend

- Node.js
- Express.js
- API REST
- JWT para autenticación
- bcrypt para cifrado de contraseñas
- Middleware para protección de rutas
- Validación de datos con express-validator, Zod o Joi

### Base de datos

Usar una base de datos relacional:

- PostgreSQL, preferentemente
- MySQL como alternativa válida

### Herramientas de desarrollo

- Visual Studio Code
- Git y GitHub
- Postman, Insomnia o Thunder Client para probar endpoints
- Docker opcional para contenerizar la base de datos y el backend
- ESLint y Prettier para mantener calidad de código

---

## 3. Arquitectura general

La aplicación debe dividirse en capas claramente separadas.

### Capa Frontend / Cliente

Responsabilidades:

- Mostrar la interfaz de usuario.
- Permitir registro e inicio de sesión.
- Mostrar la lista de tareas del usuario autenticado.
- Crear nuevas tareas.
- Editar tareas existentes.
- Eliminar tareas.
- Clasificar tareas por categorías.
- Enviar peticiones HTTP a la API REST.
- Guardar y enviar el token JWT en las rutas protegidas.

Restricciones:

- El frontend no debe conectarse directamente a la base de datos.
- Toda operación debe pasar por la API REST.
- No debe contener lógica sensible de autenticación o permisos.
- No debe exponer claves privadas, secretos o credenciales.

---

### Capa de Servicios Web / API REST

Responsabilidades:

- Recibir solicitudes desde el frontend.
- Validar datos recibidos.
- Aplicar reglas de negocio.
- Gestionar autenticación y autorización.
- Comunicarse con la base de datos.
- Responder en formato JSON.
- Proteger rutas privadas mediante JWT.

Tecnologías:

- Node.js
- Express.js

Módulos principales:

- Autenticación
- Usuarios
- Tareas
- Categorías
- Seguridad

---

### Capa de Persistencia de Datos

Responsabilidades:

- Almacenar usuarios registrados.
- Almacenar categorías de tareas.
- Almacenar tareas asociadas a cada usuario.
- Mantener relaciones entre usuarios, tareas y categorías.
- Garantizar integridad de los datos.

Tablas mínimas:

- users
- categories
- tasks

---

## 4. Flujo general del sistema

1. El usuario interactúa con la interfaz Web.
2. El frontend envía una petición HTTP a la API REST.
3. El backend recibe la solicitud.
4. El backend valida los datos.
5. Si la ruta es privada, se valida el token JWT.
6. El backend verifica permisos del usuario.
7. El backend consulta o modifica la base de datos.
8. La API devuelve una respuesta JSON.
9. El frontend muestra el resultado al usuario.

---

## 5. Endpoints mínimos requeridos

### Autenticación

| Acción | Método | Ruta | Acceso |
|---|---:|---|---|
| Registrar usuario | POST | `/api/auth/register` | Pública |
| Iniciar sesión | POST | `/api/auth/login` | Pública |

### Tareas

| Acción | Método | Ruta | Acceso |
|---|---:|---|---|
| Consultar tareas | GET | `/api/tasks` | Privada |
| Crear tarea | POST | `/api/tasks` | Privada |
| Editar tarea | PUT | `/api/tasks/:id` | Privada |
| Eliminar tarea | DELETE | `/api/tasks/:id` | Privada |

### Categorías

Se recomienda agregar endpoints para categorías:

| Acción | Método | Ruta | Acceso |
|---|---:|---|---|
| Consultar categorías | GET | `/api/categories` | Privada |
| Crear categoría | POST | `/api/categories` | Privada |
| Editar categoría | PUT | `/api/categories/:id` | Privada |
| Eliminar categoría | DELETE | `/api/categories/:id` | Privada |

---

## 6. Modelo de datos sugerido

### Tabla `users`

Campos sugeridos:

- id
- name
- email
- password_hash
- created_at
- updated_at

Reglas:

- El email debe ser único.
- La contraseña nunca debe guardarse en texto plano.
- La contraseña debe almacenarse como hash usando bcrypt.

---

### Tabla `categories`

Campos sugeridos:

- id
- user_id
- name
- created_at
- updated_at

Reglas:

- Cada categoría pertenece a un usuario.
- Un usuario solo puede ver y modificar sus propias categorías.

---

### Tabla `tasks`

Campos sugeridos:

- id
- user_id
- category_id
- title
- description
- status
- due_date
- created_at
- updated_at

Estados permitidos:

- pendiente
- en proceso
- completada

Reglas:

- Cada tarea pertenece a un usuario.
- Una tarea puede tener una categoría.
- El título no puede estar vacío.
- El usuario autenticado solo puede gestionar sus propias tareas.

---

## 7. Reglas de seguridad obligatorias

### Autenticación con JWT

Cuando el usuario inicia sesión correctamente, el backend debe generar un token JWT.

El frontend debe enviar el token en cada petición protegida usando el encabezado:

```http
Authorization: Bearer token_jwt
```

### Cifrado de contraseñas

Las contraseñas deben cifrarse con bcrypt antes de guardarse en la base de datos.

No se permite almacenar contraseñas en texto plano.

### Autorización por usuario

La API debe validar que cada usuario solo pueda acceder a sus propios recursos.

Ejemplo:

- El usuario con `id = 1` no debe poder editar, consultar o eliminar tareas del usuario con `id = 2`.

### Validación de datos

Validaciones mínimas:

| Campo | Regla |
|---|---|
| Email | Debe tener formato válido |
| Contraseña | Debe tener longitud mínima |
| Título de tarea | No puede estar vacío |
| Estado | Solo puede ser `pendiente`, `en proceso` o `completada` |

### Protección de rutas

Rutas públicas:

```txt
POST /api/auth/register
POST /api/auth/login
```

Rutas privadas:

```txt
GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id
GET /api/categories
POST /api/categories
PUT /api/categories/:id
DELETE /api/categories/:id
```

---

## 8. Estructura sugerida del proyecto

```txt
taskmanager-web/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── styles/
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   └── server.js
│   └── package.json
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── .gitignore
├── README.md
└── AGENTS.md
```

---

## 9. Reglas para el agente de IA

El agente debe seguir estas instrucciones al generar código o modificar el proyecto.

### Reglas generales

- Mantener separación clara entre frontend, backend y base de datos.
- No mezclar lógica de base de datos dentro del frontend.
- No crear rutas sin validación.
- No omitir la autenticación en rutas privadas.
- Mantener nombres claros y consistentes.
- Documentar funciones importantes.
- Priorizar código simple, legible y fácil de mantener.

### Reglas para frontend

- Crear componentes reutilizables.
- Separar servicios HTTP en una carpeta `services`.
- Manejar estados de carga, error y éxito.
- No guardar datos sensibles en el código fuente.
- Usar el token JWT solo para autenticar peticiones protegidas.
- Redirigir al login si el usuario no está autenticado.
- Mostrar mensajes claros al usuario.

### Reglas para backend

- Usar arquitectura por rutas, controladores, servicios y middlewares.
- Implementar middleware de autenticación JWT.
- Validar entradas antes de procesarlas.
- Cifrar contraseñas con bcrypt.
- No devolver el hash de contraseña en respuestas JSON.
- Manejar errores con respuestas claras.
- Usar variables de entorno para secretos y configuración.

### Reglas para base de datos

- Definir claves primarias.
- Definir claves foráneas.
- Relacionar tareas y categorías con usuarios.
- Evitar datos huérfanos.
- Usar migraciones o scripts SQL claros.
- Incluir datos de prueba en `seed.sql` si es necesario.

---

## 10. Variables de entorno sugeridas

Backend:

```env
PORT=3000
DATABASE_URL=postgresql://usuario:password@localhost:5432/taskmanager
JWT_SECRET=colocar_un_secreto_seguro
JWT_EXPIRES_IN=1d
BCRYPT_SALT_ROUNDS=10
```

Frontend:

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 11. Criterios mínimos de aceptación

La aplicación se considera funcional cuando cumple lo siguiente:

- El usuario puede registrarse.
- El usuario puede iniciar sesión.
- El backend genera un token JWT.
- El frontend puede consumir la API REST.
- El usuario puede crear tareas.
- El usuario puede consultar solo sus propias tareas.
- El usuario puede editar solo sus propias tareas.
- El usuario puede eliminar solo sus propias tareas.
- El usuario puede clasificar tareas por categoría.
- Las contraseñas se guardan cifradas.
- Las rutas privadas rechazan solicitudes sin token.
- Las rutas privadas rechazan tokens inválidos.
- El sistema responde en formato JSON.
- La base de datos contiene al menos las tablas `users`, `categories` y `tasks`.

---

## 12. Pruebas recomendadas

### Pruebas manuales con Postman o Thunder Client

Probar:

- Registro de usuario.
- Inicio de sesión.
- Consulta de tareas sin token.
- Consulta de tareas con token válido.
- Creación de tarea.
- Edición de tarea propia.
- Intento de edición de tarea de otro usuario.
- Eliminación de tarea.
- Validación de campos incorrectos.

### Pruebas automatizadas recomendadas

Backend:

- Jest
- Supertest

Casos sugeridos:

- Registro exitoso.
- Login exitoso.
- Login con credenciales incorrectas.
- Ruta privada sin token.
- Ruta privada con token inválido.
- CRUD de tareas por usuario autenticado.
- Restricción de acceso a tareas de otros usuarios.

---

## 13. Recomendaciones de implementación por fases

### Fase 1: Configuración inicial

- Crear repositorio.
- Crear carpetas `frontend`, `backend` y `database`.
- Configurar React.
- Configurar Node.js con Express.
- Configurar conexión a PostgreSQL o MySQL.

### Fase 2: Base de datos

- Crear tabla `users`.
- Crear tabla `categories`.
- Crear tabla `tasks`.
- Definir relaciones.
- Crear datos de prueba.

### Fase 3: Autenticación

- Crear registro de usuario.
- Crear inicio de sesión.
- Implementar bcrypt.
- Implementar JWT.
- Crear middleware de autenticación.

### Fase 4: CRUD de tareas

- Crear endpoints de tareas.
- Validar datos.
- Proteger rutas.
- Asociar tareas al usuario autenticado.

### Fase 5: Categorías

- Crear endpoints de categorías.
- Asociar categorías al usuario autenticado.
- Permitir asignar categoría a tareas.

### Fase 6: Frontend

- Crear pantallas de registro y login.
- Crear dashboard de tareas.
- Crear formulario de tareas.
- Crear vista de categorías.
- Conectar frontend con backend.

### Fase 7: Seguridad y pruebas

- Probar rutas públicas y privadas.
- Validar permisos por usuario.
- Revisar manejo de errores.
- Ejecutar pruebas manuales y automatizadas.

### Fase 8: Documentación

- Crear README.md.
- Documentar instalación.
- Documentar variables de entorno.
- Documentar endpoints.
- Documentar uso general de la aplicación.

---

## 14. Entregables esperados

- Aplicación frontend funcional.
- API REST funcional.
- Base de datos relacional con mínimo tres tablas.
- Autenticación con JWT.
- Contraseñas cifradas con bcrypt.
- Rutas privadas protegidas.
- Validación de datos.
- README.md con instrucciones.
- Scripts SQL o migraciones.
- Evidencia de pruebas de endpoints.
- Capturas de funcionamiento de la aplicación.

---

## 15. Restricciones importantes

- No usar almacenamiento local como reemplazo de base de datos.
- No guardar contraseñas sin cifrar.
- No permitir acceso directo del frontend a la base de datos.
- No permitir que un usuario modifique información de otro.
- No dejar rutas privadas sin protección.
- No subir archivos `.env` al repositorio.
- No exponer secretos, tokens o credenciales.
