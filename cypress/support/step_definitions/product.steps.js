// ══════════════════════════════════════════════════════════════════════════════
//  Step Definitions: Product Browsing & Search Feature
//  File: cypress/support/step_definitions/product.steps.js
//
//  ✍️  KHADIJAH WRITES THIS FILE
//
//  Instructions:
//  1. Each step MUST match a step you wrote in product.feature exactly
//  2. Use the ProductsPage methods to interact with the product listing page
//  3. See cypress/support/pages/ProductsPage.js for all available methods
// ══════════════════════════════════════════════════════════════════════════════

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// ─── Page Object Import ────────────────────────────────────────────────────
const productsPage = require("../pages/ProductsPage");

// ══════════════════════════════════════════════════════════════════════════════
//  ✍️ YOUR STEP DEFINITIONS GO BELOW
// ══════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Products Page Navigation + Visibility Steps
//  Write the matching steps for:
//    "User can view all products on the products page"
// ─────────────────────────────────────────────────────────────────────────────

// Given('I am on the products page', () => {
//   📝 YOUR CODE HERE
//   Hint: Call productsPage.navigate()
// });

// Then('I should see a list of products', () => {
//   📝 YOUR CODE HERE
//   Hint: Call productsPage.assertProductsVisible() and productsPage.assertOnProductsPage()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Product Search Steps
//  Write the matching steps for:
//    "User searches for a product and gets results"
//    "Search returns no results for an invalid product name"
// ─────────────────────────────────────────────────────────────────────────────

// When('I search for the product {string}', (keyword) => {
//   📝 YOUR CODE HERE
//   Hint: Call productsPage.searchForProduct(keyword)
// });

// Then('I should see search results for {string}', (keyword) => {
//   📝 YOUR CODE HERE
//   Hint: Call productsPage.assertSearchResults()
//         and check that product names contain the keyword
// });

// Then('I should see no products in the search results', () => {
//   📝 YOUR CODE HERE
//   Hint: After search, the product list should have length 0
//         OR the page should show a "no results" state
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Add to Cart Steps
//  Write the matching steps for:
//    "User adds a product to cart from the products page"
// ─────────────────────────────────────────────────────────────────────────────

// When('I add the first product to my cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Call productsPage.addProductToCart(0) to add the first product
// });

// Then('I should see a confirmation that the product was added', () => {
//   📝 YOUR CODE HERE
//   Hint: Call productsPage.assertProductAddedModal()
// });
