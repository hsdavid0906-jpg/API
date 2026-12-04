module.exports = {
  Query: require('./user').Query,
  Mutation: { ...require('./user').Mutation, ...require('./profile').Mutation },
  Profile: { ...require('./profile').Profile, updatedAt: (profile) => profile.updatedAt.toISOString() },
  User: { createdAt: (user) => user.createdAt.toISOString() },
};
