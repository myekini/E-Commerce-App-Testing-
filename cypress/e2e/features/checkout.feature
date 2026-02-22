# ══════════════════════════════════════════════════════════════════════════════
#  Feature: Checkout & Order Placement
#  Layer: 1 — UI End-to-End Testing (Cypress + Cucumber BDD)
#  Target: https://automationexercise.com/checkout
#
#  ✍️  KHADIJAH WRITES THIS FILE
#
#  Instructions:
#  1. Write your test scenarios below using Gherkin syntax
#  2. Each step needs a matching implementation in:
#     → cypress/support/step_definitions/checkout.steps.js
#  3. This is the MOST important flow for any e-commerce site — be comprehensive!
#
#  💡 TIP: Checkout is the final conversion step. It needs:
#    - A logged-in user
#    - At least one item in the cart
#    - Valid payment details
#  Your Background should set all of this up!
# ══════════════════════════════════════════════════════════════════════════════

Feature: Checkout and Order Placement
  As a logged-in shopper with items in my cart
  I want to complete the checkout process
  So that I can successfully place my order

  Background:
    Given I am logged in as a valid user
    And I have at least one product in my cart

  # ═══════════════════════════════════════════════════════════════════════════
  #  ✅ HAPPY PATH SCENARIOS
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: User can view delivery address details on checkout page
    # 📝 YOUR TASK: Write steps to proceed to checkout and verify address is shown
    # Flow: Go to cart → Click proceed to checkout → Verify address section exists
    # Expected result: The delivery address is visible on the checkout page
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: User successfully places an order with valid payment details
    # 📝 YOUR TASK: Write the full end-to-end happy path checkout
    # Flow: Checkout → Add comment → Place order → Enter card details → Confirm
    # Tip: Use card details from cypress/fixtures/products.json
    # Expected result: "Order Placed!" confirmation message is visible
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  # ═══════════════════════════════════════════════════════════════════════════
  #  ❌ UNHAPPY PATH SCENARIOS
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: Guest user is prompted to login when trying to checkout
    # 📝 YOUR TASK: Write steps for a GUEST (not logged in) user attempting checkout
    # Flow: Add to cart (as guest) → Click proceed to checkout → See login modal
    # Expected result: A modal appears asking user to Login or Register
    # Note: This scenario should NOT have the logged-in Background — handle this differently!
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:
