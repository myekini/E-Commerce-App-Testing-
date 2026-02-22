// ─────────────────────────────────────────────────────────────────────────────
//  LoginPage — Page Object
//
//  Encapsulates all selectors and actions for the Login / Registration page.
//  URL: https://automationexercise.com/login
//
//  PRE-BUILT: You do NOT need to modify this file.
//  Your task is to use these methods in your step definitions.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");

class LoginPage extends BasePage {
  // ─── Selectors ─────────────────────────────────────────────────────────────
  // Login Form
  get loginEmailInput() {
    return cy.get('[data-qa="login-email"]');
  }
  get loginPasswordInput() {
    return cy.get('[data-qa="login-password"]');
  }
  get loginButton() {
    return cy.get('[data-qa="login-button"]');
  }
  get loginErrorMessage() {
    return cy.get('p[style*="color: red"]');
  }
  get loginFormHeading() {
    return cy.contains("h2", "Login to your account");
  }

  // Registration Form
  get registerNameInput() {
    return cy.get('[data-qa="signup-name"]');
  }
  get registerEmailInput() {
    return cy.get('[data-qa="signup-email"]');
  }
  get registerButton() {
    return cy.get('[data-qa="signup-button"]');
  }
  get registerErrorMsg() {
    return cy.contains("p", "Email Address already exist!");
  }

  // Navbar (reflects logged-in state)
  get loggedInUsername() {
    return cy.contains("Logged in as");
  }
  get logoutLink() {
    return cy.get('a[href="/logout"]');
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * navigate()
   * Navigates to the login page.
   */
  navigate() {
    cy.visit("/login");
    this.waitForPageLoad();
    return this;
  }

  /**
   * enterLoginEmail(email)
   * Types an email into the login email field.
   */
  enterLoginEmail(email) {
    this.loginEmailInput.clear().type(email);
    return this;
  }

  /**
   * enterLoginPassword(password)
   * Types a password into the login password field.
   */
  enterLoginPassword(password) {
    this.loginPasswordInput.clear().type(password);
    return this;
  }

  /**
   * clickLogin()
   * Clicks the Login button.
   */
  clickLogin() {
    this.loginButton.click();
    return this;
  }

  /**
   * login(email, password)
   * Convenience method: fills and submits the login form in one call.
   */
  login(email, password) {
    return this.enterLoginEmail(email)
      .enterLoginPassword(password)
      .clickLogin();
  }

  /**
   * clickLogout()
   * Clicks the logout link from the navbar.
   */
  clickLogout() {
    this.logoutLink.click();
    return this;
  }

  /**
   * enterRegisterName(name)
   * Types a name into the registration name field.
   */
  enterRegisterName(name) {
    this.registerNameInput.clear().type(name);
    return this;
  }

  /**
   * enterRegisterEmail(email)
   * Types an email into the registration email field.
   */
  enterRegisterEmail(email) {
    this.registerEmailInput.clear().type(email);
    return this;
  }

  /**
   * clickRegister()
   * Clicks the New User Signup button.
   */
  clickRegister() {
    this.registerButton.click();
    return this;
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**
   * assertLoginPageVisible()
   * Confirms the login page heading is visible.
   */
  assertLoginPageVisible() {
    this.loginFormHeading.should("be.visible");
    return this;
  }

  /**
   * assertLoggedIn()
   * Confirms the "Logged in as" text is visible in the navbar.
   */
  assertLoggedIn() {
    this.loggedInUsername.should("be.visible");
    return this;
  }

  /**
   * assertLoginError(expectedMessage)
   * Checks that a login error message is visible and contains expected text.
   */
  assertLoginError(expectedMessage) {
    this.loginErrorMessage
      .should("be.visible")
      .and("contain.text", expectedMessage);
    return this;
  }

  /**
   * assertLoggedOut()
   * Confirms the user is on the login page after logout.
   */
  assertLoggedOut() {
    cy.url().should("include", "/login");
    this.loginFormHeading.should("be.visible");
    return this;
  }
}

module.exports = new LoginPage();
