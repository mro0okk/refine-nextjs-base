describe("i18n locale routing", () => {
  it("redirects / to the default locale", () => {
    cy.visit("/");
    cy.location("pathname").should("match", /^\/vi/);
  });

  it("serves the English login page", () => {
    cy.visit("/en/login");
    cy.location("pathname").should("eq", "/en/login");
  });
});
