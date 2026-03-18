const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const { UsersApi } = require("../../support/api");

let response;

Given("el servicio de usuarios está disponible", () => {
  cy.wrap(null).as("serviceReady");
});

When("consulto todos los usuarios", () => {
  UsersApi.getAll().then((res) => { response = res; });
});

When("consulto el usuario con id {int}", (id) => {
  UsersApi.getById(id).then((res) => { response = res; });
});

When("creo un usuario con nombre {string} y email {string}", (name, email) => {
  UsersApi.create({ name, email }).then((res) => { response = res; });
});

Then("la respuesta tiene status code {int}", (statusCode) => {
  expect(response.status).to.eq(statusCode);
});

Then("la respuesta contiene una lista de usuarios", () => {
  expect(response.body).to.be.an("array").and.have.length.greaterThan(0);
});

Then("la respuesta contiene el campo {string}", (field) => {
  expect(response.body).to.have.property(field);
});
