# ══════════════════════════════════════════════════════════════════════════════
#  Feature: User Authentication
#  Layer: 1 — UI End-to-End Testing (Cypress + Cucumber BDD)
#  Target: https://automationexercise.com/login
#
#  ✍️  KHADIJAH WRITES THIS FILE
#
#  Instructions:
#  1. Write your test scenarios below using Gherkin syntax (Given/When/Then/And)
#  2. Each step you write here needs a matching step definition in:
#     → cypress/support/step_definitions/login.steps.js
#  3. Think like a user — what journeys would a real person take?
#  4. Cover HAPPY paths (success) AND UNHAPPY paths (failures/errors)
#
#  Gherkin Refresher:
#    Feature:    → What feature are we testing? (top-level label)
#    Background: → Steps that run BEFORE every scenario in this file
#    Scenario:   → One specific test case / user story
#    Given       → Starting state / precondition
#    When        → The action the user takes
#    Then        → The expected outcome / result
#    And         → Continues a Given/When/Then chain
#
#  💡 TIP: Keep scenarios short — ideally 3–6 steps. Each scenario tests ONE thing.
# ══════════════════════════════════════════════════════════════════════════════

Feature: User Authentication
  As a registered user
  I want to be able to log in and log out of my account
  So that I can access my personal shopping information

  # ── Background ────────────────────────────────────────────────────────────
  # The Background block runs before every Scenario below.
  # Since all these tests start on the login page, put that step here.
  Background:
    Given I am on the login page

  # ═══════════════════════════════════════════════════════════════════════════
  #  ✅ HAPPY PATH SCENARIOS
  #  These test that things work correctly when the user does the right thing.
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: Successful login with valid credentials
    # 📝 YOUR TASK: Write the steps for a successful login
    # Tip: Use the valid credentials from cypress/fixtures/users.json
    # Expected result: The user should see "Logged in as [name]" in the navbar
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: Successful logout after login
    # 📝 YOUR TASK: Write steps for a user who logs in and then logs out
    # Expected result: User is redirected back to the login page
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  # ═══════════════════════════════════════════════════════════════════════════
  #  ❌ UNHAPPY PATH SCENARIOS
  #  These test that the app handles errors correctly — just as important!
  # ═══════════════════════════════════════════════════════════════════════════

  Scenario: Login fails with incorrect password
    # 📝 YOUR TASK: Write steps for login with the wrong password
    # Expected result: An error message appears telling the user credentials are wrong
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: Login fails with an unregistered email address
    # 📝 YOUR TASK: Write steps for login with an email that has no account
    # Expected result: An error message appears (same error as wrong password — good to note!)
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:


  Scenario: Login fails when both fields are empty
    # 📝 YOUR TASK: Write steps where the user clicks Login without filling anything in
    # Expected result: Some form of validation or error response
    #
    # DELETE THIS COMMENT BLOCK AND WRITE YOUR STEPS BELOW:
