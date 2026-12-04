import { userResolvers } from './user.js';
import { profileResolvers } from './profile.js';

export const resolvers = {
  Query: { ...userResolvers.Query, ...profileResolvers.Query, health: () => 'ok' },
  Mutation: { ...userResolvers.Mutation, ...profileResolvers.Mutation },
  User: { ...userResolvers.User, ...profileResolvers.User },
  Profile: profileResolvers.Profile,
};
