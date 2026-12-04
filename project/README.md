# API — Proyecto de Toledo

API GraphQL con Node.js 20+, Apollo Server 4, Express y MongoDB/Mongoose. Incluye registro e inicio de sesión JWT, administración de usuarios y perfiles, y registro de accesos.

## Inicio rápido

1. Instala Node.js 20+ y ejecuta `npm install` en esta carpeta.
2. Copia `.env.example` como `.env`; configura MongoDB y un `JWT_SECRET` aleatorio de al menos 32 caracteres. No compartas ni subas `.env`.
3. Opcional: configura `ADMIN_NAME`, `ADMIN_EMAIL` y `ADMIN_PASSWORD`, y crea el primer administrador con `npm run seed:admin`.
4. Ejecuta `npm run dev`; GraphQL estará en `http://localhost:4000/graphql`.

Consulta [DOCUMENTACION.md](./DOCUMENTACION.md) para variables, operaciones y seguridad.
