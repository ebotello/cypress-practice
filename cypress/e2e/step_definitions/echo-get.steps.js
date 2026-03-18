const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const { EchoGetApi } = require("../../support/api");
const {
  validateStatusCode,
  validateResponseTime,
  validateHeader,
  validateBodyFields,
} = require("../../support/helpers/assertions");

let response;

// --- WHEN ---

When("realizo una petición GET al echo server", () => {
  EchoGetApi.get().then((res) => {
    response = res;
  });
});

When("realizo una petición GET con query params {string}", (params) => {
  EchoGetApi.get(params).then((res) => {
    response = res;
  });
});

When("realizo una petición GET con header custom {string} valor {string}", (header, value) => {
  EchoGetApi.getWithHeaders({ [header]: value }).then((res) => {
    response = res;
  });
});

// --- THEN ---

Then("el status code es {int}", (code) => {
  validateStatusCode(response, code);
});

Then("el response time es menor a 3 segundos", () => {
  validateResponseTime(response);
});

Then("el header {string} contiene {string}", (header, value) => {
  validateHeader(response, header, value);
});

Then("el body contiene los campos {string}", (fieldsStr) => {
  const fields = fieldsStr.split(",");
  validateBodyFields(response.body, fields);
});

Then("el campo {string} refleja el param {string} con valor {string}", (field, param, value) => {
  expect(response.body[field], `${field}.${param} debe ser '${value}'`).to.have.property(param, value);
});

Then("el campo {string} refleja el header {string}", (field, header) => {
  const headers = response.body[field];
  const headerKey = Object.keys(headers).find((k) => k.toLowerCase() === header.toLowerCase());
  expect(headerKey, `Header '${header}' debe estar presente en el response`).to.exist;
});

Then("el campo {string} es un string no vacío", (field) => {
  expect(response.body[field], `'${field}' debe ser un string no vacío`).to.be.a("string").and.not.be.empty;
});
