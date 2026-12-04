# Documentación técnica

## Requisitos e instalación

Node.js 20 o superior y una instancia MongoDB accesible. Desde `project/`: `npm install`, `cp .env.example .env`; edita `.env` y ejecuta `npm run dev`. En producción, proporciona variables de entorno desde el gestor de secretos del despliegue y usa `npm start`.

## Configuración

- `PORT`: puerto HTTP (4000 por defecto).
- `MONGODB_URI`: URI de conexión de MongoDB (obligatoria).
- `JWT_SECRET`: clave privada de firma JWT (obligatoria, mínimo 32 caracteres).
- `JWT_EXPIRES_IN`: duración del token (por defecto `1d`).
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: credenciales para el script de inicialización.

`.env` está excluido de Git. `.env.example` contiene solo valores de ejemplo; reemplaza sus marcadores localmente.

## GraphQL

Endpoint: `POST /graphql` (Apollo Sandbox habilitado solo en desarrollo). El servidor responde `GET /health` para comprobación de disponibilidad.

Mutaciones principales: `register(name,email,password)`, `login(email,password)`, `updateProfile(bio,avatarUrl)`. Consultas: `me`, `users` (solo administrador), `myProfile`, `profile(userId)`. Para las operaciones autenticadas envía `Authorization: Bearer <token>` en la cabecera HTTP. Registro crea usuarios con rol `USER`; no permite elegir el propio rol.

`register` devuelve un token y el usuario; `login` devuelve el token y el usuario. Las contraseñas se guardan con bcrypt y nunca se incluyen en las respuestas. Los errores de autenticación no revelan si una cuenta existe.

## Estructura

- `src/index.js`: servidor Express/Apollo y contexto de petición.
- `src/config/`: validación de configuración y conexión MongoDB.
- `src/models/`: usuario, perfil y bitácora de accesos.
- `src/utils/`: JWT, hashing y guardas de autorización.
- `src/graphql/`: esquema y resolutores.
- `src/scripts/seedAdmin.js`: alta idempotente del primer administrador.

## Primer administrador

Configura las tres variables `ADMIN_*` en `.env` y ejecuta `npm run seed:admin`. El script falla si faltan los valores requeridos y no degrada ni sobrescribe a un usuario existente. Guarda las credenciales de forma segura y cámbialas según la política de tu organización.

## Seguridad y despliegue

Usa HTTPS, secretos robustos y únicos, una base de datos con mínimo privilegio, límites de red y copias de seguridad. Configura expiración de JWT apropiada y rota `JWT_SECRET` mediante un proceso controlado (tokens existentes dejarán de validar). Mantén dependencias actualizadas. Apollo introspection/Sandbox están deshabilitados en producción. Este scaffold no implementa recuperación de contraseña, verificación de correo, rate limiting ni refresh tokens; añádelos antes de exponer el servicio públicamente.
