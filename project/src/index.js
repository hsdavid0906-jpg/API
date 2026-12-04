const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { ApolloServerPluginDrainHttpServer } = require('@apollo/server/plugin/drainHttpServer');
const http = require('http');
const { json } = require('express');
const env = require('./config/env');
const connectDB = require('./config/db');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');
const { verifyToken } = require('./utils/auth');
const User = require('./models/User');

async function start() {
  await connectDB();
  const app = express();
  const httpServer = http.createServer(app);
  app.disable('x-powered-by');
  app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));
  const server = new ApolloServer({
    typeDefs, resolvers, introspection: !env.isProduction,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });
  await server.start();
  app.use('/graphql', json({ limit: '100kb' }), expressMiddleware(server, {
    context: async ({ req }) => {
      let user = null;
      const authorization = req.headers.authorization || '';
      if (authorization.startsWith('Bearer ')) {
        try { const payload = verifyToken(authorization.slice(7)); user = await User.findById(payload.sub); }
        catch (_error) { user = null; }
      }
      return { user, ip: req.ip, userAgent: (req.headers['user-agent'] || '').slice(0, 500) };
    },
  }));
  await new Promise((resolve) => httpServer.listen({ port: env.port, host: '0.0.0.0' }, resolve));
  console.log(`API escuchando en http://localhost:${env.port}/graphql`);
}

start().catch((error) => { console.error('No se pudo iniciar la API:', error.message); process.exit(1); });
