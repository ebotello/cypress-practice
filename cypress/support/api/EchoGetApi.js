class EchoGetApi {
  static baseUrl = Cypress.env("echoApiUrl");
  static endpoint = "/get";

  static get(queryParams = "") {
    const qs = queryParams ? `?${queryParams}` : "";
    return cy.api("GET", `${this.endpoint}${qs}`, null, { baseUrl: this.baseUrl });
  }

  static getWithHeaders(headers) {
    return cy.api("GET", this.endpoint, null, { baseUrl: this.baseUrl, headers });
  }
}

module.exports = EchoGetApi;
