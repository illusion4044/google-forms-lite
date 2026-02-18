import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone"; // <-- використовується зараз замість expressMiddleware


// Типи в пам'яті

interface Question {
  id: string;
  title: string;
  type: "TEXT" | "MULTIPLE_CHOICE" | "CHECKBOX" | "DATE";
  options?: string[];
}

interface Form {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

interface Answer {
  questionId: string;
  value: string[];
}

interface Response {
  id: string;
  formId: string;
  answers: Answer[];
}

const forms: Form[] = [];
const responses: Response[] = [];


// GraphQL схема

const typeDefs = `
  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  type Question {
    id: ID!
    title: String!
    type: QuestionType!
    options: [String]
  }

  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question!]!
  }

  type Answer {
    questionId: ID!
    value: [String!]!
  }

  type Response {
    id: ID!
    formId: ID!
    answers: [Answer!]!
  }

  input QuestionInput {
    title: String!
    type: QuestionType!
    options: [String]
  }

  input AnswerInput {
    questionId: ID!
    value: [String!]!
  }

  type Query {
    forms: [Form!]!
    form(id: ID!): Form
    responses(formId: ID!): [Response!]!
  }

  type Mutation {
    createForm(title: String!, description: String, questions: [QuestionInput!]!): Form!
    submitResponse(formId: ID!, answers: [AnswerInput!]!): Response!
  }
`;


// Resolvers

const resolvers = {
  Query: {
    forms: () => forms,
    form: (_: any, { id }: { id: string }) => forms.find(f => f.id === id),
    responses: (_: any, { formId }: { formId: string }) => responses.filter(r => r.formId === formId)
  },
  Mutation: {
    createForm: (_: any, { title, description, questions }: any) => {
      const newForm: Form = {
        id: (forms.length + 1).toString(),
        title,
        description,
        questions: questions.map((q: any, idx: number) => ({
          id: (idx + 1).toString(),
          ...q
        }))
      };
      forms.push(newForm);
      return newForm;
    },
    submitResponse: (_: any, { formId, answers }: any) => {
      const newResponse: Response = {
        id: (responses.length + 1).toString(),
        formId,
        answers
      };
      responses.push(newResponse);
      return newResponse;
    }
  }
};


// Запуск сервера 

async function startServer() {
  const server = new ApolloServer({ typeDefs, resolvers });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
  });

  console.log(` Server ready at ${url}`);
}

startServer();
