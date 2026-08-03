describe("Home page", () => {
  it("renders the hero", () => {
    cy.visit("/");
    cy.contains(/next panel/i).should("be.visible");
  });
});
