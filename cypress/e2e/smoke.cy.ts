describe("smoke", () => {
  it("renders the login page", () => {
    cy.visit("/vi/login");
    cy.get("form").should("exist");
    cy.get('button[type="submit"]').should("exist");
  });
});
