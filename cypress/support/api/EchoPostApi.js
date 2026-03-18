class EchoPostApi {
  static baseUrl = Cypress.env("echoApiUrl");
  static endpoint = "/post";

  static post(body) {
    return cy.api("POST", this.endpoint, body, { baseUrl: this.baseUrl });
  }

  static postWithHeaders(body, headers) {
    return cy.api("POST", this.endpoint, body, { baseUrl: this.baseUrl, headers });
  }

  static postEmpty() {
    return cy.api("POST", this.endpoint, "", { baseUrl: this.baseUrl });
  }
}

module.exports = EchoPostApi;
