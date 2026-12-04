# Documentación técnica

## Arquitectura

- `src/index.js`: inicializa MongoDB, el esquema GraphQL y el servidor HTTP.
- `src/config/env.js`: valida y centraliza variables de entorno.
- `src/config/db.js`: conexión con MongoDB.
- `src/models/`: modelos Mongoose `User`, `Profile` y `AccessLog`.
- `src/utils/auth.js`: hash/verificación bcrypt y JWT.
- `src/utils/guards.js`: autorización autenticada y exclusiva de administradores.
- `src/graphql/typeDefs/`: esquema GraphQL SDL.
- `src/graphql/resolvers/`: resolvers de usuarios y perfiles.
- `src/scripts/seedAdmin.js`: crea el primer administrador o eleva de forma explícita el usuario configurado.

## Configuración

Copia `.env.example` a `.env`. Define `MONGODB_URI` y un `JWT_SECRET` aleatorio de al menos 32 caracteres. No compartas ni subas `.env`; `.gitignore` ya lo excluye. En producción usa TLS, credenciales de base de datos con privilegio mínimo, `NODE_ENV=production`, y establece `GRAPHQL_INTROSPECTION=false`. El registro público crea solo usuarios `USER`; nunca acepta un rol del cliente.

## Operaciones GraphQL

```graphql
query { health }
mutation { register(name: "Ana", email: "ana@example.com", password: "una-clave-larga-y-segura") { token user { id name role } } }
mutation { login(email: "ana@example.com", password: "una-clave-larga-y-segura") { token user { id email role } } }
query { me { id name email role profile { bio avatarUrl } } }
mutation { updateProfile(bio: "Hola", avatarUrl: "https://example.com/avatar.png") { id bio avatarUrl } }
```

Para operaciones autenticadas, envía `Authorization: Bearer <token>`. `users` requiere rol `ADMIN`. Las contraseñas se guardan con bcrypt; el campo hash no se devuelve en consultas ordinarias. Los eventos de registro e inicio de sesión se guardan en `AccessLog`.

## Comandos

- `npm run dev`: modo desarrollo con reinicio al cambiar archivos.
- `npm start`: servidor.
- `npm run seed:admin`: alta/actualización del administrador configurado en `.env`.
- `npm run check`: comprobación sintáctica de JavaScript.

## Notas para despliegue

La API no habilita CORS abierto ni confía automáticamente en cabeceras proxy para determinar IP. Configura proxy/TLS y límites de tasa a nivel del despliegue antes de exponerla públicamente. Revisa y fija dependencias, añade pruebas automatizadas y establece políticas de retención para logs según las necesidades del proyecto.
