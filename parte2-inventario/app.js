// app.js
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const schema = require("./schema/typeDefs");
const resolvers = require("./resolvers/inventarioResolver");

const app = express();

// Montar el endpoint GraphQL en /graphql
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: resolvers, // Los resolvers responden a cada campo del schema
    graphiql: true, // Habilitar GraphiQL (interfaz visual en el navegador)
  }),
);

app.listen(4001, () => {
  console.log(
    "Servidor GraphQL de Inventario corriendo en http://localhost:4001/graphql",
  );
  console.log("Abre tu navegador y navega a esa URL para usar GraphiQL");
});
