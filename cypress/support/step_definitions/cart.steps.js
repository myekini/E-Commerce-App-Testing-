// ══════════════════════════════════════════════════════════════════════════════
//  Step Definitions: Shopping Cart Feature
//  File: cypress/support/step_definitions/cart.steps.js
//
//  ✍️  KHADIJAH WRITES THIS FILE
//
//  Instructions:
//  1. Each step MUST match a step you wrote in cart.feature exactly
//  2. Use CartPage AND ProductsPage methods — you'll need both
//  3. The "Background" step (I am logged in) needs to be defined here too
//     OR moved to a shared steps file if you use it across multiple step files
// ══════════════════════════════════════════════════════════════════════════════

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// ─── Page Object Imports ───────────────────────────────────────────────────
const cartPage = require("../pages/CartPage");
const productsPage = require("../pages/ProductsPage");

// ══════════════════════════════════════════════════════════════════════════════
//  ✍️ YOUR STEP DEFINITIONS GO BELOW
// ══════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Shared Background Step
//  This step is used in the Background of cart.feature:
//    "Given I am logged in as a valid user"
// ─────────────────────────────────────────────────────────────────────────────

// Given('I am logged in as a valid user', () => {
//   📝 YOUR CODE HERE
//   Hint: Use cy.loginWithFixture() — the custom command in cypress/support/commands.js
//         This logs in with the credentials from cypress/fixtures/users.json
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: View Cart Steps
//  Write the matching steps for:
//    "User can view a product in the cart after adding it"
// ─────────────────────────────────────────────────────────────────────────────

// Given('I have added a product to my cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Navigate to products page, add first product, continue shopping
// });

// When('I navigate to the cart page', () => {
//   📝 YOUR CODE HERE
//   Hint: Call cartPage.navigate() OR cy.visit('/view_cart')
// });

// Then('I should see the product in my cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Call cartPage.assertCartIsNotEmpty()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Remove Item Steps
//  Write the matching steps for:
//    "User can remove a product from their cart"
// ─────────────────────────────────────────────────────────────────────────────

// When('I remove the product from my cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Call cartPage.removeItemAt(0) to remove the first item
// });

// Then('my cart should be empty', () => {
//   📝 YOUR CODE HERE
//   Hint: Call cartPage.assertCartIsEmpty()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Multiple Products Steps
//  Write the matching steps for:
//    "User can add multiple products to the cart"
// ─────────────────────────────────────────────────────────────────────────────

// Given('I have added {int} products to my cart', (count) => {
//   📝 YOUR CODE HERE
//   Hint: Loop count times: navigate to products, add product, continue shopping
// });

// Then('my cart should contain {int} items', (count) => {
//   📝 YOUR CODE HERE
//   Hint: Call cartPage.assertItemCount(count)
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Empty Cart Steps
//  Write the matching steps for:
//    "Cart is empty when no items have been added"
// ─────────────────────────────────────────────────────────────────────────────

// Given('I have not added any items to my cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Just navigate to /view_cart without adding anything first
// });

// Then('I should see an empty cart message', () => {
//   📝 YOUR CODE HERE
//   Hint: Call cartPage.assertCartIsEmpty()
// });
