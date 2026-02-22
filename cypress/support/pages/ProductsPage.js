// ─────────────────────────────────────────────────────────────────────────────
//  ProductsPage — Page Object
//
//  Encapsulates all selectors and actions for the Products listing page.
//  URL: https://automationexercise.com/products
//
//  PRE-BUILT: You do NOT need to modify this file.
//  Your task is to use these methods in your step definitions.
// ─────────────────────────────────────────────────────────────────────────────

const BasePage = require("./BasePage");

class ProductsPage extends BasePage {
  // ─── Selectors ─────────────────────────────────────────────────────────────
  get productsPageTitle() {
    return cy.contains("h2", "All Products");
  }
  get productList() {
    return cy.get(".product-image-wrapper");
  }
  get searchInput() {
    return cy.get("#search_product");
  }
  get searchButton() {
    return cy.get("#submit_search");
  }
  get searchResultsTitle() {
    return cy.contains("h2", "Searched Products");
  }
  get productNames() {
    return cy.get(".productinfo p");
  }
  get addToCartButtons() {
    return cy.get(".add-to-cart");
  }
  get continueShoppingBtn() {
    return cy.get('button.close-modal, button:contains("Continue Shopping")');
  }
  get viewCartLink() {
    return cy.get('u:contains("View Cart"), .modal-body a[href="/view_cart"]');
  }
  get brandList() {
    return cy.get(".brands-name li a");
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * navigate()
   * Navigates to the products listing page.
   */
  navigate() {
    cy.visit("/products");
    this.waitForPageLoad();
    return this;
  }

  /**
   * searchForProduct(keyword)
   * Types a keyword into the search bar and submits.
   */
  searchForProduct(keyword) {
    this.searchInput.clear().type(keyword);
    this.searchButton.click();
    return this;
  }

  /**
   * addProductToCart(index)
   * Hovers over and clicks "Add to Cart" on a product by its index (0-based).
   */
  addProductToCart(index = 0) {
    this.productList.eq(index).trigger("mouseover");
    this.productList
      .eq(index)
      .find(".add-to-cart")
      .first()
      .click({ force: true });
    return this;
  }

  /**
   * continueShopping()
   * Clicks "Continue Shopping" on the modal that appears after adding to cart.
   */
  continueShopping() {
    cy.get("button.close-modal").click({ force: true });
    return this;
  }

  /**
   * viewCart()
   * Clicks "View Cart" on the modal after adding a product.
   */
  viewCart() {
    cy.get(".modal-body").find('a[href="/view_cart"]').click();
    return this;
  }

  /**
   * filterByBrand(brandName)
   * Clicks a brand name in the left sidebar to filter products.
   */
  filterByBrand(brandName) {
    this.brandList.contains(brandName).click();
    return this;
  }

  /**
   * getProductNameAt(index)
   * Returns the Cypress chain for the product name at a given index.
   */
  getProductNameAt(index) {
    return this.productNames.eq(index);
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**
   * assertOnProductsPage()
   * Confirms the "All Products" heading is visible.
   */
  assertOnProductsPage() {
    this.productsPageTitle.should("be.visible");
    cy.url().should("include", "/products");
    return this;
  }

  /**
   * assertSearchResults()
   * Confirms the "Searched Products" heading and at least one result is visible.
   */
  assertSearchResults() {
    this.searchResultsTitle.should("be.visible");
    this.productList.should("have.length.greaterThan", 0);
    return this;
  }

  /**
   * assertProductsVisible()
   * Confirms at least one product card is rendered on the page.
   */
  assertProductsVisible() {
    this.productList.should("have.length.greaterThan", 0);
    return this;
  }

  /**
   * assertProductAddedModal()
   * Confirms the "Added!" modal appeared after adding to cart.
   */
  assertProductAddedModal() {
    cy.get("#cartModal").should("be.visible");
    cy.get("#cartModal").should("contain.text", "Added!");
    return this;
  }
}

module.exports = new ProductsPage();
