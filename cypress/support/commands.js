// ─────────────────────────────────────────────────────────────────────────────
//  Custom Cypress Commands
//
//  These reusable commands abstract common interactions used across
//  multiple test suites. They are available globally as cy.<commandName>()
// ─────────────────────────────────────────────────────────────────────────────

/**
 * cy.loginViaUI(email, password)
 * Navigates to the login page and logs in with provided credentials.
 * Use this for tests that NEED to be logged in before they start.
 */
Cypress.Commands.add("loginViaUI", (email, password) => {
  cy.visit("/login");
  cy.get('[data-qa="login-email"]').clear().type(email);
  cy.get('[data-qa="login-password"]').clear().type(password);
  cy.get('[data-qa="login-button"]').click();
});

/**
 * cy.loginWithFixture()
 * Logs in using the valid credentials stored in cypress/fixtures/users.json
 * This is the preferred login command for tests that just need an authenticated state.
 */
Cypress.Commands.add("loginWithFixture", () => {
  cy.fixture("users").then((users) => {
    cy.loginViaUI(users.validUser.email, users.validUser.password);
  });
});

/**
 * cy.navigateTo(path)
 * Navigates to a specific path relative to the baseUrl.
 * Waits for the page to fully load before resolving.
 */
Cypress.Commands.add("navigateTo", (path) => {
  cy.visit(path);
  cy.get("body").should("be.visible");
});

/**
 * cy.dismissAdOrModal()
 * Safely dismisses any ad overlay or modal if present.
 * Prevents test failures caused by ad popups on the AUT.
 */
Cypress.Commands.add("dismissAdOrModal", () => {
  cy.get("body").then(($body) => {
    if ($body.find("#exampleModal").length > 0) {
      cy.get("#exampleModal")
        .find('[data-dismiss="modal"], .close')
        .click({ force: true });
    }
  });
});

/**
 * cy.verifyPageTitle(expectedTitle)
 * Asserts that the current page title contains the expected string.
 */
Cypress.Commands.add("verifyPageTitle", (expectedTitle) => {
  cy.title().should("include", expectedTitle);
});

/**
 * cy.addProductToCartByIndex(index)
 * Adds a product to cart by its position in the product list (0-indexed).
 * Handles the hover action required to reveal the "Add to Cart" button.
 */
Cypress.Commands.add("addProductToCartByIndex", (index) => {
  cy.get(".product-image-wrapper").eq(index).trigger("mouseover");
  cy.get(".product-image-wrapper")
    .eq(index)
    .find(".add-to-cart")
    .first()
    .click({ force: true });
});
