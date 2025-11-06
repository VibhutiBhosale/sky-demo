import { createSchema } from 'graphql-yoga';

export const typeDefs = /* GraphQL */ `
  enum PlanType { PREPAID POSTPAID }
  type Plan {
    id: ID!
    slug: String!
    name: String!
    type: PlanType!
    price: Int!
    dataGb: Int!
    benefits: [String!]!
    regions: [Region!]!
  }
  type Region { id: ID!, code: String!, name: String! }
  type Offer { id: ID!, code: String!, title: String!, desc: String!, price: Int! }

  type User {
    id: ID!, email: String!, name: String, region: Region, plan: Plan, offers: [Offer!]!
  }

  input PlanFilter {
    minDataGb: Int
    maxPrice: Int
    type: PlanType
    benefitsInclude: [String!]
    regionCode: String
  }

  enum SortKey { PRICE_ASC PRICE_DESC DATA_ASC DATA_DESC }

  type Query {
    plans(filter: PlanFilter, sort: SortKey): [Plan!]!
    plan(slug: String!): Plan
    offers: [Offer!]!
    me: User
  }

  type AuthPayload { token: String!, user: User! }
  input LoginInput { email: String!, password: String! }

  type Mutation {
    login(input: LoginInput!): AuthPayload!
    addOffer(code: String!): User!
    changeRegion(code: String!): User!
    selectPlan(slug: String!): User!
    recharge(amount: Int!): Boolean!
  }
`;

export const schema = createSchema({ typeDefs, resolvers: {/* in ./resolvers */} });
