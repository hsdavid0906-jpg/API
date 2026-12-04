# API — Proyecto de Toledo

API GraphQL con Node.js, MongoDB y autenticación JWT. La configuración local vive en `.env` (no se versiona); usa `.env.example` como plantilla.

## Inicio rápido

Requisitos: Node.js 20+ y MongoDB accesible.

```bash
npm install
cp .env.example .env
# Edita .env: genera un JWT_SECRET largo y configura MONGODB_URI
npm run dev
```

GraphQL: `http://localhost:4000/graphql`. Para iniciar el primer administrador, configura `ADMIN_NAME`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` en `.env` y ejecuta `npm run seed:admin`.

Consulta [DOCUMENTACION.md](./DOCUMENTACION.md) para las operaciones GraphQL, seguridad y configuración.
