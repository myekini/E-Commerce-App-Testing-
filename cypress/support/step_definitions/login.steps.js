// ══════════════════════════════════════════════════════════════════════════════
//  Step Definitions: Login Feature
//  File: cypress/support/step_definitions/login.steps.js
//
//  ✍️  KHADIJAH WRITES THIS FILE
//
//  Instructions:
//  1. Each step definition MUST match a step you wrote in login.feature exactly
//  2. Import the LoginPage object at the top (already done for you below)
//  3. Write the Cypress actions inside each step function
//  4. Use the LoginPage methods — e.g. loginPage.navigate(), loginPage.login(email, password)
//
//  How step definitions work:
//    Given('text from your feature file', () => { /* your Cypress code here */ })
//    When('text from your feature file', () => { /* your Cypress code here */ })
//    Then('text from your feature file', () => { /* your Cypress code here */ })
//
//  💡 TIP: If a step has a variable (like a username), use {} in the feature file
//          and add a parameter to your function: Given('I log in as {string}', (username) => {...})
// ══════════════════════════════════════════════════════════════════════════════

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// ─── Page Object Import ────────────────────────────────────────────────────
// PRE-BUILT: These page objects have all the methods you need.
// See: cypress/support/pages/LoginPage.js for available methods.
const loginPage = require("../pages/LoginPage");

// ─── Fixture Import Helper ─────────────────────────────────────────────────
// Use this to load test data from cypress/fixtures/users.json
// Example: cy.fixture('users').then((users) => { ... })

// ══════════════════════════════════════════════════════════════════════════════
//  ✍️ YOUR STEP DEFINITIONS GO BELOW
//  Match the text EXACTLY to what you wrote in login.feature
// ══════════════════════════════════════════════════════════════════════════════

// PRE-BUILT EXAMPLE — Study this pattern, then replicate it for your own steps:
Given("I am on the login page", () => {
  // Navigates to /login and waits for the page to load
  loginPage.navigate();
  loginPage.assertLoginPageVisible();
});

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Successful Login Steps
//  Write the matching steps for:
//    "Successful login with valid credentials"
// ─────────────────────────────────────────────────────────────────────────────

// When('I enter valid login credentials', () => {
//   📝 YOUR CODE HERE
//   Hint: Use cy.fixture('users') to load data, then call loginPage.login(email, password)
// });

// Then('I should be logged in and see my username in the navbar', () => {
//   📝 YOUR CODE HERE
//   Hint: Call loginPage.assertLoggedIn()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Logout Steps
//  Write the matching steps for:
//    "Successful logout after login"
// ─────────────────────────────────────────────────────────────────────────────

// When('I click the logout button', () => {
//   📝 YOUR CODE HERE
//   Hint: Call loginPage.clickLogout()
// });

// Then('I should be redirected to the login page', () => {
//   📝 YOUR CODE HERE
//   Hint: Call loginPage.assertLoggedOut()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Failed Login Steps
//  Write the matching steps for:
//    "Login fails with incorrect password"
//    "Login fails with an unregistered email address"
//    "Login fails when both fields are empty"
// ─────────────────────────────────────────────────────────────────────────────

// When('I enter valid email with incorrect password', () => {
//   📝 YOUR CODE HERE
//   Hint: Use the wrongPasswordUser from fixtures, then call loginPage.login(...)
// });

// When('I enter an email address that is not registered', () => {
//   📝 YOUR CODE HERE
//   Hint: Use the invalidUser from fixtures
// });

// Then('I should see an authentication error message', () => {
//   📝 YOUR CODE HERE
//   Hint: Call loginPage.assertLoginError('Your email or password is incorrect!')
// });

// When('I click login without entering any credentials', () => {
//   📝 YOUR CODE HERE
//   Hint: Just click the login button without typing anything — loginPage.clickLogin()
// });
