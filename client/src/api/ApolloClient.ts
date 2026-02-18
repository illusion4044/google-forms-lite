import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client/core";

//  HttpLink для підключення до сервера
const link = new HttpLink({
  uri: "http://localhost:4000/graphql"
});

// створення ApolloClient
export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link
});
