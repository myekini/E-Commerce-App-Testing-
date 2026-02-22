// ─────────────────────────────────────────────────────────────────────────────
//  Cypress Support Entry Point
//  This file runs BEFORE every test. It loads global configuration,
//  custom commands, and the Cucumber BDD plugin.
// ─────────────────────────────────────────────────────────────────────────────

// Import all custom Cypress commands
import "./commands";

// ─────────────────────────────────────────────────────────────────────────────
//  Global Before / After Hooks
// ─────────────────────────────────────────────────────────────────────────────
before(() => {
  cy.log("🚀 QA Automation Suite — Starting Test Session");
});

after(() => {
  cy.log("✅ QA Automation Suite — Test Session Complete");
});

// ─────────────────────────────────────────────────────────────────────────────
//  Suppress uncaught exception errors from the AUT (Application Under Test)
//  AutomationExercise.com occasionally throws JS errors unrelated to our tests
// ─────────────────────────────────────────────────────────────────────────────
Cypress.on("uncaught:exception", (err) => {
  // Return false to prevent test failure on AUT-originated errors
  if (
    err.message.includes("ResizeObserver") ||
    err.message.includes("Script error") ||
    err.message.includes("adsbygoogle")
  ) {
    return false;
  }
  return true;
});
