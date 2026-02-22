// ─────────────────────────────────────────────────────────────────────────────
//  CheckoutPage — Page Object
//
//  Encapsulates all selectors and actions for the multi-step Checkout flow.
//  Steps: Delivery Address → Order Comment → Payment → Order Confirmation
//
//  PRE-BUILT: You do NOT need to modify this file.
//  Your task is to use these methods in your step definitions.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");

class CheckoutPage extends BasePage {
  // ─── Selectors — Address & Comment ─────────────────────────────────────────
  get deliveryAddress() {
    return cy.get("#address_delivery");
  }
  get billingAddress() {
    return cy.get("#address_invoice");
  }
  get orderCommentBox() {
    return cy.get("textarea.form-control");
  }
  get placeOrderButton() {
    return cy.get("a.btn.btn-default.check_out");
  }

  // ─── Selectors — Payment ───────────────────────────────────────────────────
  get nameOnCardInput() {
    return cy.get('[data-qa="name-on-card"]');
  }
  get cardNumberInput() {
    return cy.get('[data-qa="card-number"]');
  }
  get cvvInput() {
    return cy.get('[data-qa="cvc"]');
  }
  get expiryMonthInput() {
    return cy.get('[data-qa="expiry-month"]');
  }
  get expiryYearInput() {
    return cy.get('[data-qa="expiry-year"]');
  }
  get payButton() {
    return cy.get('[data-qa="pay-button"]');
  }

  // ─── Selectors — Confirmation ──────────────────────────────────────────────
  get orderConfirmationMsg() {
    return cy.contains("h2", "Order Placed!");
  }
  get congratsMessage() {
    return cy.get('[data-qa="order-placed"]');
  }
  get continueButton() {
    return cy.get('[data-qa="continue-button"]');
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * navigate()
   * Navigates directly to the checkout page.
   * Note: User must be logged in and have items in cart for this to work.
   */
  navigate() {
    cy.visit("/checkout");
    this.waitForPageLoad();
    return this;
  }

  /**
   * addOrderComment(comment)
   * Types a comment in the order comment textarea.
   */
  addOrderComment(comment) {
    this.orderCommentBox.clear().type(comment);
    return this;
  }

  /**
   * clickPlaceOrder()
   * Clicks the "Place Order" button to proceed to payment.
   */
  clickPlaceOrder() {
    this.placeOrderButton.click();
    return this;
  }

  /**
   * enterPaymentDetails(cardDetails)
   * Fills in all payment form fields.
   * @param {Object} cardDetails - { name, number, cvv, month, year }
   */
  enterPaymentDetails(cardDetails) {
    this.nameOnCardInput.clear().type(cardDetails.name);
    this.cardNumberInput.clear().type(cardDetails.number);
    this.cvvInput.clear().type(cardDetails.cvv);
    this.expiryMonthInput.clear().type(cardDetails.month);
    this.expiryYearInput.clear().type(cardDetails.year);
    return this;
  }

  /**
   * clickPayAndConfirm()
   * Clicks the final "Pay and Confirm Order" button.
   */
  clickPayAndConfirm() {
    this.payButton.click();
    return this;
  }

  /**
   * completePayment(cardDetails)
   * Convenience method: fills payment form and submits.
   */
  completePayment(cardDetails) {
    return this.enterPaymentDetails(cardDetails).clickPayAndConfirm();
  }

  /**
   * clickContinue()
   * Clicks the "Continue" button on the order confirmation page.
   */
  clickContinue() {
    this.continueButton.click();
    return this;
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**
   * assertDeliveryAddressVisible()
   * Confirms the delivery address section is rendered on the checkout page.
   */
  assertDeliveryAddressVisible() {
    this.deliveryAddress.should("be.visible");
    return this;
  }

  /**
   * assertOnPaymentPage()
   * Confirms the URL includes /payment and the payment form is visible.
   */
  assertOnPaymentPage() {
    cy.url().should("include", "/payment");
    this.nameOnCardInput.should("be.visible");
    return this;
  }

  /**
   * assertOrderPlaced()
   * Confirms the "Order Placed!" success heading is visible.
   */
  assertOrderPlaced() {
    this.orderConfirmationMsg.should("be.visible");
    cy.url().should("include", "/payment_done");
    return this;
  }

  /**
   * assertOnCheckoutPage()
   * Confirms the checkout delivery address is visible (page loaded).
   */
  assertOnCheckoutPage() {
    cy.url().should("include", "/checkout");
    this.deliveryAddress.should("be.visible");
    return this;
  }
}

module.exports = new CheckoutPage();
