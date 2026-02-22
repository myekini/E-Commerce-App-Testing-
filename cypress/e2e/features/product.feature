# ══════════════════════════════════════════════════════════════════════════════
#  Feature: Product Browsing & Search
#  Layer: 1 — UI End-to-End Testing (Cypress + Cucumber BDD)
#  Target: https://automationexercise.com/products
#
#  ✍️  KHADIJAH WRITES THIS FILE
#
#  Instructions:
#  1. Write your test scenarios below using Gherkin syntax
#  2. Each step needs a matching implementation in:
#     → cypress/support/step_definitions/product.steps.js
#  3. Think about what a shopper does on a product listing page
#
#  💡 TIP: Products pages often have search, filtering, and navigation.
#           Test each of these behaviours separately!
# ══════════════════════════════════════════════════════════════════════════════

Feature: Product Browsing and Search
  As a shopper
  I want to browse and search for products
  So that I can find items I want to purchase

  # ═══════════════════════════════════════════════════════════════════════════
  #  ✅ HAPPY PATH SCENARIOS
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: User can view all products on the products page
    # 📝 YOUR TASK: Write steps that verify the products page loads and shows products
    # Starting point: Where does the user begin? (Homepage? Directly on products page?)
    # Expected result: The "All Products" heading is visible and products are displayed
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: User searches for a product and gets results
    # 📝 YOUR TASK: Write steps for a user searching for "Dress"
    # Expected result: "Searched Products" heading is visible, results are shown
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: User adds a product to cart from the products page
    # 📝 YOUR TASK: Write steps for hovering on a product and adding it to basket
    # Expected result: A "Added!" modal/confirmation appears
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  # ═══════════════════════════════════════════════════════════════════════════
  #  ❌ UNHAPPY PATH SCENARIOS
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: Search returns no results for an invalid product name
    # 📝 YOUR TASK: Write steps for searching something that doesn't exist
    # Tip: Use the "nonExistent" search term from cypress/fixtures/products.json
    # Expected result: The searched products section shows no items
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:
