const { GraphQLError } = require('graphql');
const User = require('../../models/User');
const Profile = require('../../models/Profile');
const AccessLog = require('../../models/AccessLog');
const { hashPassword, verifyPassword, createToken } = require('../../utils/auth');
const { requireAuth, requireAdmin } = require('../../utils/guards');

function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 12 || password.length > 128) {
    throw new GraphQLError('La contraseña debe tener entre 12 y 128 caracteres.', { extensions: { code: 'BAD_USER_INPUT' } });
  }
}
function validEmail(email) { return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254; }

module.exports = {
  Query: {
    me: (_parent, _args, context) => requireAuth(context),
    users: async (_parent, _args, context) => { requireAdmin(context); return User.find().sort({ createdAt: -1 }); },
  },
  Mutation: {
    register: async (_parent, { name, email, password }, context) => {
      if (!name || name.trim().length > 100 || !validEmail(email)) throw new GraphQLError('Nombre o correo inválido.', { extensions: { code: 'BAD_USER_INPUT' } });
      validatePassword(password);
      const normalizedEmail = email.trim().toLowerCase();
      if (await User.exists({ email: normalizedEmail })) throw new GraphQLError('No se pudo crear la cuenta con esos datos.', { extensions: { code: 'BAD_USER_INPUT' } });
      const user = await User.create({ name: name.trim(), email: normalizedEmail, passwordHash: await hashPassword(password) });
      await Profile.create({ user: user._id });
      await AccessLog.create({ user: user._id, action: 'REGISTER', ip: context.ip, userAgent: context.userAgent });
      return { token: createToken(user), user };
    },
    login: async (_parent, { email, password }, context) => {
      const user = validEmail(email) ? await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash') : null;
      if (!user || !(await verifyPassword(password || '', user.passwordHash))) throw new GraphQLError('Correo o contraseña incorrectos.', { extensions: { code: 'UNAUTHENTICATED' } });
      await AccessLog.create({ user: user._id, action: 'LOGIN', ip: context.ip, userAgent: context.userAgent });
      return { token: createToken(user), user };
    },
  },
};
