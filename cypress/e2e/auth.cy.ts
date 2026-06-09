describe("auth guard + login", () => {
  it("redirects an unauthenticated user away from the dashboard", () => {
    cy.clearCookies();
    cy.visit("/vi/dashboard");
    cy.location("pathname").should("eq", "/vi/login");
  });

  it("logs in (mock provider) and lands on the dashboard", () => {
    cy.clearCookies();
    cy.visit("/vi/login");
    cy.get('input[type="email"]').type("demo@example.com");
    cy.get('input[type="password"]').type("password");
    cy.get('button[type="submit"]').click();
    cy.location("pathname", { timeout: 10000 }).should("eq", "/vi/dashboard");
  });
});
