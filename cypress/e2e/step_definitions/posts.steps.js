const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const { PostsApi } = require("../../support/api");

let response;

Given("el servicio de posts está disponible", () => {
  cy.wrap(null).as("serviceReady");
});

When("consulto todos los posts", () => {
  PostsApi.getAll().then((res) => { response = res; });
});

When("creo un post con titulo {string} y body {string} para el usuario {int}", (title, body, userId) => {
  PostsApi.create({ title, body, userId }).then((res) => { response = res; });
});

When("elimino el post con id {int}", (id) => {
  PostsApi.delete(id).then((res) => { response = res; });
});

Then("la respuesta de posts tiene status code {int}", (statusCode) => {
  expect(response.status).to.eq(statusCode);
});

Then("la respuesta contiene una lista de posts", () => {
  expect(response.body).to.be.an("array").and.have.length.greaterThan(0);
});
