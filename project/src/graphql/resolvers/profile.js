const { GraphQLError } = require('graphql');
const Profile = require('../../models/Profile');
const User = require('../../models/User');
const { requireAuth, requireAdmin } = require('../../utils/guards');

module.exports = {
  Query: {
    myProfile: async (_parent, _args, context) => { const user = requireAuth(context); return Profile.findOne({ user: user._id }); },
    profile: async (_parent, { userId }, context) => {
      const requester = requireAuth(context);
      if (requester.role !== 'ADMIN' && requester.id !== userId) throw new GraphQLError('Permisos insuficientes.', { extensions: { code: 'FORBIDDEN' } });
      return Profile.findOne({ user: userId });
    },
  },
  Mutation: {
    updateProfile: async (_parent, { bio, avatarUrl }, context) => {
      const user = requireAuth(context);
      if (bio == null && avatarUrl == null) throw new GraphQLError('Indica al menos un campo para actualizar.', { extensions: { code: 'BAD_USER_INPUT' } });
      if (bio != null && (typeof bio !== 'string' || bio.length > 500)) throw new GraphQLError('La biografía no puede exceder 500 caracteres.', { extensions: { code: 'BAD_USER_INPUT' } });
      if (avatarUrl != null && (typeof avatarUrl !== 'string' || avatarUrl.length > 2048 || (avatarUrl && !/^https:\/\//i.test(avatarUrl)))) throw new GraphQLError('La URL del avatar debe ser HTTPS.', { extensions: { code: 'BAD_USER_INPUT' } });
      const update = {}; if (bio != null) update.bio = bio; if (avatarUrl != null) update.avatarUrl = avatarUrl;
      return Profile.findOneAndUpdate({ user: user._id }, { $set: update, $setOnInsert: { user: user._id } }, { new: true, upsert: true, runValidators: true });
    },
  },
  Profile: { user: (profile) => User.findById(profile.user) },
};
