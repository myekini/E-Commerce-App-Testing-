// ─────────────────────────────────────────────────────────────────────────────
//  BasePage — Page Object Model Foundation
//
//  All page objects extend this class to inherit shared utility methods.
//  This enforces consistency and reduces code duplication across the suite.
// ─────────────────────────────────────────────────────────────────────────────

class BasePage {
  /**
   * navigate()
   * Navigates to this page's URL. Must be implemented by child classes.
   */
  navigate() {
    throw new Error("navigate() must be implemented by subclass");
  }

  /**
   * waitForPageLoad()
   * Waits for the page body to be visible — basic page load assertion.
   */
  waitForPageLoad() {
    cy.get("body").should("be.visible");
    return this;
  }

  /**
   * getByDataQa(selector)
   * Gets an element by its data-qa attribute — the preferred selector strategy
   * on AutomationExercise.com as these attributes are stable and test-specific.
   */
  getByDataQa(selector) {
    return cy.get(`[data-qa="${selector}"]`);
  }

  /**
   * getByText(text)
   * Gets an element containing specific visible text.
   */
  getByText(text) {
    return cy.contains(text);
  }

  /**
   * assertCurrentUrl(path)
   * Asserts the current URL includes the expected path.
   */
  assertCurrentUrl(path) {
    cy.url().should("include", path);
    return this;
  }

  /**
   * assertVisible(selector)
   * Asserts an element is visible on the page.
   */
  assertVisible(selector) {
    cy.get(selector).should("be.visible");
    return this;
  }

  /**
   * assertText(selector, expectedText)
   * Asserts an element contains the expected text.
   */
  assertText(selector, expectedText) {
    cy.get(selector).should("contain.text", expectedText);
    return this;
  }

  /**
   * typeInField(selector, value)
   * Clears a field and types a value into it.
   */
  typeInField(selector, value) {
    cy.get(selector).clear().type(value);
    return this;
  }

  /**
   * clickElement(selector)
   * Clicks an element.
   */
  clickElement(selector) {
    cy.get(selector).click();
    return this;
  }

  /**
   * scrollToElement(selector)
   * Scrolls an element into view.
   */
  scrollToElement(selector) {
    cy.get(selector).scrollIntoView();
    return this;
  }
}

module.exports = BasePage;
