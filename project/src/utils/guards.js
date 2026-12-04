const { GraphQLError } = require('graphql');

function requireAuth(context) {
  if (!context.user) throw new GraphQLError('Autenticación requerida.', { extensions: { code: 'UNAUTHENTICATED' } });
  return context.user;
}
function requireAdmin(context) {
  const user = requireAuth(context);
  if (user.role !== 'ADMIN') throw new GraphQLError('Permisos insuficientes.', { extensions: { code: 'FORBIDDEN' } });
  return user;
}

module.exports = { requireAuth, requireAdmin };
