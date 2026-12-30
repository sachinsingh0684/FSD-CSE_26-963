const express = require('express');
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/express');

const schema = buildSchema(`
  type Student { id: ID!, name: String!, age: Int! }
  type Query { hello: String, students: [Student] }
  type Mutation { addStudent(name: String!, age: Int!): Student }
`);

const students = [{ id: '1', name: 'Asha', age: 21 }];

const root = {
  hello: () => 'Hello GraphQL',
  students: () => students,
  addStudent: ({ name, age }) => {
    const s = { id: String(students.length + 1), name, age };
    students.push(s);
    return s;
  }
};


const app = express();
app.all('/graphql', createHandler({ schema, rootValue: root }));
app.listen(3000, () => console.log('http://localhost:3000/graphql'));