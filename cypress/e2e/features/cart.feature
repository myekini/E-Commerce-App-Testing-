# ══════════════════════════════════════════════════════════════════════════════
#  Feature: Shopping Cart Management
#  Layer: 1 — UI End-to-End Testing (Cypress + Cucumber BDD)
#  Target: https://automationexercise.com/view_cart
#
#  ✍️  KHADIJAH WRITES THIS FILE
#
#  Instructions:
#  1. Write your test scenarios below using Gherkin syntax
#  2. Each step needs a matching implementation in:
#     → cypress/support/step_definitions/cart.steps.js
#  3. The cart is a critical business area — be thorough!
#
#  💡 TIP: The cart scenarios often need items added BEFORE you can test cart
#           behaviour. Use your Background or login step to set up the state first.
# ══════════════════════════════════════════════════════════════════════════════

Feature: Shopping Cart Management
  As a logged-in shopper
  I want to manage my shopping cart
  So that I can control what I buy before checkout

  Background:
    Given I am logged in as a valid user

  # ═══════════════════════════════════════════════════════════════════════════
  #  ✅ HAPPY PATH SCENARIOS
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: User can view a product in the cart after adding it
    # 📝 YOUR TASK: Write steps that add a product then verify it's in the cart
    # Flow: Browse products → Add to cart → View cart → Confirm item is there
    # Expected result: The cart page shows the correct product
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: User can remove a product from their cart
    # 📝 YOUR TASK: Write steps that add a product, then remove it
    # Flow: Add to cart → View cart → Click remove → Cart is empty
    # Expected result: The empty cart message should be visible
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: User can add multiple products to the cart
    # 📝 YOUR TASK: Write steps that add 2 different products and verify both are in cart
    # Expected result: Cart shows 2 rows / 2 items
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  # ═══════════════════════════════════════════════════════════════════════════
  #  ❌ UNHAPPY PATH SCENARIOS
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: Cart is empty when no items have been added
    # 📝 YOUR TASK: Write steps to verify the cart is empty on first visit
    # Flow: Navigate directly to cart page → Verify empty state
    # Expected result: Empty cart message is displayed
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:
