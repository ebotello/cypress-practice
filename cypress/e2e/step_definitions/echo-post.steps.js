const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const { EchoPostApi } = require("../../support/api");
const {
  validateStatusCode,
  validateResponseTime,
  validateHeader,
  validateBodyFields,
} = require("../../support/helpers/assertions");

let response;
let sentPayload;

// --- WHEN ---

When("realizo una petición POST con un payload JSON válido", () => {
  cy.fixture("echoTestData").then((data) => {
    sentPayload = data.postPayload;
    EchoPostApi.post(sentPayload).then((res) => {
      response = res;
    });
  });
});

When("realizo una petición POST con body vacío", () => {
  EchoPostApi.postEmpty().then((res) => {
    response = res;
  });
});

When("realizo una petición POST con header custom {string} valor {string}", (header, value) => {
  cy.fixture("echoTestData").then((data) => {
    sentPayload = data.postPayload;
    EchoPostApi.postWithHeaders(sentPayload, { [header]: value }).then((res) => {
      response = res;
    });
  });
});

// --- THEN ---

Then("el status code del POST es {int}", (code) => {
  validateStatusCode(response, code);
});

Then("el response time del POST es menor a 3 segundos", () => {
  validateResponseTime(response);
});

Then("el header {string} del POST contiene {string}", (header, value) => {
  validateHeader(response, header, value);
});

Then("el body del POST contiene los campos {string}", (fieldsStr) => {
  const fields = fieldsStr.split(",");
  validateBodyFields(response.body, fields);
});

Then("el campo {string} refleja el payload enviado", (field) => {
  expect(response.body[field], "El JSON reflejado debe coincidir con el enviado").to.deep.eq(sentPayload);
});

Then("el campo {string} del response es nulo", (field) => {
  expect(response.body[field], `'${field}' debe ser null cuando el body está vacío`).to.be.null;
});

Then("el campo {string} del POST refleja el header {string}", (field, header) => {
  const headers = response.body[field];
  const headerKey = Object.keys(headers).find((k) => k.toLowerCase() === header.toLowerCase());
  expect(headerKey, `Header '${header}' debe estar presente en el response`).to.exist;
});
