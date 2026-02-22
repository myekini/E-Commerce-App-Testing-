// ─────────────────────────────────────────────────────────────────────────────
//  CartPage — Page Object
//
//  Encapsulates all selectors and actions for the Shopping Cart page.
//  URL: https://automationexercise.com/view_cart
//
//  PRE-BUILT: You do NOT need to modify this file.
//  Your task is to use these methods in your step definitions.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");

class CartPage extends BasePage {
  // ─── Selectors ─────────────────────────────────────────────────────────────
  get cartTable() {
    return cy.get("#cart_info_table");
  }
  get cartItems() {
    return cy.get("#cart_info_table tbody tr");
  }
  get productNames() {
    return cy.get(".cart_description h4 a");
  }
  get productPrices() {
    return cy.get(".cart_price p");
  }
  get productQuantities() {
    return cy.get(".cart_quantity button");
  }
  get productTotals() {
    return cy.get(".cart_total_price");
  }
  get removeButtons() {
    return cy.get(".cart_quantity_delete");
  }
  get emptyCartMessage() {
    return cy.get("#empty_cart");
  }
  get proceedToCheckout() {
    return cy.get(".btn.btn-default.check_out");
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * navigate()
   * Navigates directly to the cart page.
   */
  navigate() {
    cy.visit("/view_cart");
    this.waitForPageLoad();
    return this;
  }

  /**
   * removeItemAt(index)
   * Removes a cart item by its row index (0-based).
   */
  removeItemAt(index = 0) {
    this.removeButtons.eq(index).click();
    return this;
  }

  /**
   * removeAllItems()
   * Removes all items from the cart one by one.
   */
  removeAllItems() {
    this.removeButtons.each(($btn) => {
      cy.wrap($btn).click();
      cy.wait(500); // brief pause after each removal for UI to update
    });
    return this;
  }

  /**
   * clickProceedToCheckout()
   * Clicks the "Proceed To Checkout" button.
   */
  clickProceedToCheckout() {
    this.proceedToCheckout.click();
    return this;
  }

  /**
   * handleLoginModal()
   * If a login/register modal appears, clicks "Register / Login" link.
   * This handles the scenario when a guest user tries to checkout.
   */
  handleLoginModal() {
    cy.get(".modal-body").find('a[href="/login"]').click();
    return this;
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**
   * assertCartIsNotEmpty()
   * Confirms the cart table is visible and has at least one item.
   */
  assertCartIsNotEmpty() {
    this.cartTable.should("be.visible");
    this.cartItems.should("have.length.greaterThan", 0);
    return this;
  }

  /**
   * assertCartIsEmpty()
   * Confirms the empty cart message is visible.
   */
  assertCartIsEmpty() {
    this.emptyCartMessage.should("be.visible");
    return this;
  }

  /**
   * assertItemCount(count)
   * Confirms exactly N items are in the cart.
   */
  assertItemCount(count) {
    this.cartItems.should("have.length", count);
    return this;
  }

  /**
   * assertProductInCart(productName)
   * Confirms a product with a specific name is in the cart.
   */
  assertProductInCart(productName) {
    this.productNames.should("contain.text", productName);
    return this;
  }

  /**
   * assertOnCartPage()
   * Confirms the current URL is the cart page.
   */
  assertOnCartPage() {
    cy.url().should("include", "/view_cart");
    this.cartTable.should("exist");
    return this;
  }
}

module.exports = new CartPage();
