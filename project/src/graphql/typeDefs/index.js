const { gql } = require('graphql-tag');

module.exports = gql`
  type User { id: ID!, name: String!, email: String!, role: String!, createdAt: String! }
  type Profile { id: ID!, user: User!, bio: String!, avatarUrl: String!, updatedAt: String! }
  type AuthPayload { token: String!, user: User! }
  type Query { me: User, users: [User!]!, myProfile: Profile, profile(userId: ID!): Profile }
  type Mutation {
    register(name: String!, email: String!, password: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    updateProfile(bio: String, avatarUrl: String): Profile!
  }
`;
