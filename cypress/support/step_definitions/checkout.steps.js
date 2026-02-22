// ══════════════════════════════════════════════════════════════════════════════
//  Step Definitions: Checkout & Order Placement Feature
//  File: cypress/support/step_definitions/checkout.steps.js
//
//  ✍️  KHADIJAH WRITES THIS FILE
//
//  Instructions:
//  1. Each step MUST match a step you wrote in checkout.feature exactly
//  2. The checkout flow is multi-step — set up preconditions in Background steps
//  3. Use CheckoutPage, CartPage, and ProductsPage as needed
// ══════════════════════════════════════════════════════════════════════════════

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// ─── Page Object Imports ───────────────────────────────────────────────────
const checkoutPage = require("../pages/CheckoutPage");
const cartPage = require("../pages/CartPage");
const productsPage = require("../pages/ProductsPage");

// ══════════════════════════════════════════════════════════════════════════════
//  ✍️ YOUR STEP DEFINITIONS GO BELOW
// ══════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Background Setup Steps
//  These steps appear in the Background of checkout.feature:
//    "Given I am logged in as a valid user"           ← already in cart.steps.js
//    "And I have at least one product in my cart"
// ─────────────────────────────────────────────────────────────────────────────
//  NOTE: If "I am logged in as a valid user" is already defined in cart.steps.js,
//        you do NOT need to define it again — Cypress BDD will find it automatically.
//        Only define NEW steps here.

// Given('I have at least one product in my cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Navigate to products page, hover over first product, add to cart,
//         then continue shopping. The item is now in the cart.
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Checkout Navigation Steps
//  Write the matching steps for:
//    "User can view delivery address details on checkout page"
// ─────────────────────────────────────────────────────────────────────────────

// When('I proceed to checkout from the cart', () => {
//   📝 YOUR CODE HERE
//   Hint: Navigate to cart, then call cartPage.clickProceedToCheckout()
// });

// Then('I should see my delivery address on the checkout page', () => {
//   📝 YOUR CODE HERE
//   Hint: Call checkoutPage.assertDeliveryAddressVisible()
//         and checkoutPage.assertOnCheckoutPage()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Full Order Placement Steps
//  Write the matching steps for:
//    "User successfully places an order with valid payment details"
// ─────────────────────────────────────────────────────────────────────────────

// When('I complete the checkout with a valid order comment and payment details', () => {
//   📝 YOUR CODE HERE
//   Hint:
//   1. Go to cart → proceed to checkout
//   2. Add an order comment using checkoutPage.addOrderComment(...)
//   3. Click place order: checkoutPage.clickPlaceOrder()
//   4. Load card details from fixtures: cy.fixture('products').then((data) => {...})
//   5. Complete payment: checkoutPage.completePayment(data.cardDetails)
// });

// Then('I should see the order confirmation message', () => {
//   📝 YOUR CODE HERE
//   Hint: Call checkoutPage.assertOrderPlaced()
// });

// ─────────────────────────────────────────────────────────────────────────────
//  📝 TODO: Guest Checkout Steps
//  Write the matching steps for:
//    "Guest user is prompted to login when trying to checkout"
//  NOTE: This scenario does NOT have the logged-in background,
//        so you'll need to handle it differently (don't call loginWithFixture)
// ─────────────────────────────────────────────────────────────────────────────

// Given('I am a guest user not logged in', () => {
//   📝 YOUR CODE HERE
//   Hint: Just visit the homepage — no login needed
//         cy.visit('/')
// });

// When('I add an item to cart and try to proceed to checkout', () => {
//   📝 YOUR CODE HERE
//   Hint: Add to cart as guest → navigate to cart → click proceed to checkout
// });

// Then('I should see a prompt to login or register', () => {
//   📝 YOUR CODE HERE
//   Hint: A modal should appear with a link to /login
//         Check that cy.get('.modal-body') contains the login link
// });
