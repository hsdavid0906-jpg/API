import { GraphQLError } from 'graphql';
import { User } from '../../models/User.js';
import { AccessLog } from '../../models/AccessLog.js';
import { createToken, hashPassword, verifyPassword } from '../../utils/auth.js';
import { requireAdmin, requireAuth } from '../../utils/guards.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const userResolvers = {
  Query: {
    me: async (_parent, _args, context) => {
      const auth = requireAuth(context);
      return User.findById(auth.id);
    },
    users: async (_parent, _args, context) => {
      requireAdmin(context);
      return User.find().sort({ createdAt: -1 });
    },
  },
  Mutation: {
    register: async (_parent, { name, email, password }, context) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!emailPattern.test(normalizedEmail)) throw new GraphQLError('Correo electrónico no válido.');
      if (typeof password !== 'string' || password.length < 12 || password.length > 128) {
        throw new GraphQLError('La contraseña debe tener entre 12 y 128 caracteres.');
      }
      if (await User.exists({ email: normalizedEmail })) throw new GraphQLError('Ese correo ya está registrado.');
      const user = await User.create({ name, email: normalizedEmail, passwordHash: await hashPassword(password) });
      await AccessLog.create({ user: user._id, action: 'REGISTER', ip: context.ip, userAgent: context.userAgent });
      return { token: createToken(user), user };
    },
    login: async (_parent, { email, password }, context) => {
      const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
      if (!user || !(await verifyPassword(password, user.passwordHash))) {
        throw new GraphQLError('Correo o contraseña incorrectos.', { extensions: { code: 'UNAUTHENTICATED' } });
      }
      await AccessLog.create({ user: user._id, action: 'LOGIN', ip: context.ip, userAgent: context.userAgent });
      return { token: createToken(user), user };
    },
  },
  User: { id: user => user.id, createdAt: user => user.createdAt?.toISOString?.() ?? '' },
};
