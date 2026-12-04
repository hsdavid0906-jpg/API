import { GraphQLError } from 'graphql';

export function requireAuth(context) {
  if (!context.user) throw new GraphQLError('Debes iniciar sesión.', { extensions: { code: 'UNAUTHENTICATED' } });
  return context.user;
}

export function requireAdmin(context) {
  const user = requireAuth(context);
  if (user.role !== 'ADMIN') throw new GraphQLError('Se requieren permisos de administrador.', { extensions: { code: 'FORBIDDEN' } });
  return user;
}
