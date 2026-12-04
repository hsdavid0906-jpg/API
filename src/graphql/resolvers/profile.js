import { Profile } from '../../models/Profile.js';
import { requireAuth } from '../../utils/guards.js';

export const profileResolvers = {
  Query: {
    profile: async (_parent, _args, context) => {
      const user = requireAuth(context);
      return Profile.findOne({ user: user.id });
    },
  },
  Mutation: {
    updateProfile: async (_parent, { bio, avatarUrl }, context) => {
      const user = requireAuth(context);
      const updates = {};
      if (bio !== undefined) updates.bio = bio;
      if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;
      return Profile.findOneAndUpdate(
        { user: user.id },
        { $set: updates, $setOnInsert: { user: user.id } },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
      );
    },
  },
  Profile: { id: profile => profile.id, userId: profile => String(profile.user) },
  User: { profile: user => Profile.findOne({ user: user._id }) },
};
