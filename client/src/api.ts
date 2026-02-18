// src/api.ts
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client/core";

const link = new HttpLink({
  uri: "http://localhost:4000/graphql"
});

export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link
});
