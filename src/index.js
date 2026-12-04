import { createServer } from 'node:http';
import { createYoga } from '@graphql-yoga/node';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import { typeDefs } from './graphql/typeDefs/index.js';
import { resolvers } from './graphql/resolvers/index.js';
import { getUserFromAuthorization } from './utils/auth.js';

await connectDatabase();
const yoga = createYoga({
  schema: { typeDefs, resolvers },
  graphqlEndpoint: '/graphql',
  graphiql: env.nodeEnv !== 'production',
  maskedErrors: true,
  context: ({ request }) => ({
    user: getUserFromAuthorization(request.headers.get('authorization')),
    ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? undefined,
    userAgent: request.headers.get('user-agent') ?? undefined,
  }),
});
const server = createServer(yoga);
server.listen(env.port, () => console.info(`API lista en http://localhost:${env.port}/graphql`));
