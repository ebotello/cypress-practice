const THRESHOLD = Cypress.env("responseTimeThreshold") || 3000;

function validateStatusCode(response, expected) {
  expect(response.status, `Status code debe ser ${expected}`).to.eq(expected);
}

function validateResponseTime(response) {
  expect(response.duration, `Response time debe ser < ${THRESHOLD}ms`).to.be.lessThan(THRESHOLD);
}

function validateHeader(response, headerName, expectedValue) {
  const headerValue = response.headers[headerName.toLowerCase()];
  expect(headerValue, `Header '${headerName}' debe estar presente`).to.exist;
  if (expectedValue) {
    expect(headerValue, `Header '${headerName}' debe contener '${expectedValue}'`).to.include(expectedValue);
  }
}

function validateBodyFields(body, fields) {
  fields.forEach((field) => {
    expect(body, `Body debe contener el campo '${field}'`).to.have.property(field);
  });
}

function validateBodyFieldValue(body, field, expectedValue) {
  expect(body[field], `Campo '${field}' debe ser '${expectedValue}'`).to.deep.eq(expectedValue);
}

module.exports = {
  validateStatusCode,
  validateResponseTime,
  validateHeader,
  validateBodyFields,
  validateBodyFieldValue,
};
