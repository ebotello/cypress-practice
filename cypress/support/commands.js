Cypress.Commands.add("api", (method, endpoint, body = null, options = {}) => {
  const { baseUrl, headers } = options;
  const requestOptions = {
    method,
    url: `${baseUrl || Cypress.env("apiUrl")}${endpoint}`,
    failOnStatusCode: false,
  };
  if (body !== null && body !== undefined) requestOptions.body = body;
  if (headers) requestOptions.headers = headers;
  return cy.request(requestOptions);
});

Cypress.Commands.add("validateSchema", (response, requiredFields) => {
  requiredFields.forEach((field) => {
    expect(response.body).to.have.property(field);
  });
});
