class PostsApi {
  static baseEndpoint = "/posts";

  static getAll() {
    return cy.api("GET", this.baseEndpoint);
  }

  static getById(id) {
    return cy.api("GET", `${this.baseEndpoint}/${id}`);
  }

  static getByUserId(userId) {
    return cy.api("GET", `${this.baseEndpoint}?userId=${userId}`);
  }

  static create(body) {
    return cy.api("POST", this.baseEndpoint, body);
  }

  static update(id, body) {
    return cy.api("PUT", `${this.baseEndpoint}/${id}`, body);
  }

  static delete(id) {
    return cy.api("DELETE", `${this.baseEndpoint}/${id}`);
  }
}

module.exports = PostsApi;
