# Implementation Guide — QA Automation Suite

**Author:** Khadijat Muhammad  
**Purpose:** Step-by-step instructions for completing the test implementation across all 4 layers.

The project scaffolding is fully built. Your task is to write the test logic in the files marked below.

---

## Before You Start

### Install dependencies

```bash
cd "E-Commerce App Testing (Upgraded)"
npm install
```

### Register a test account

Before writing any tests, create a real account on AutomationExercise.com that matches the fixtures:

1. Go to [https://automationexercise.com/login](https://automationexercise.com/login)
2. Use the signup form on the right-hand side
3. Use these exact credentials (they match `cypress/fixtures/users.json`):
   - Name: `Khadijah Test User`
   - Email: `khadijah.test@qaproject.com`
   - Password: `Test@12345`
4. Complete the full registration and confirm you can log in manually before writing tests against it

---

## What Is Pre-Built vs. What You Write

| File                                           | Status        | Action Required                                      |
| ---------------------------------------------- | ------------- | ---------------------------------------------------- |
| `cypress.config.js`                            | Pre-built     | No changes needed                                    |
| `package.json`                                 | Pre-built     | No changes needed                                    |
| `cypress/support/pages/*.js`                   | Pre-built     | Read and understand the available methods            |
| `cypress/support/commands.js`                  | Pre-built     | Use `cy.loginWithFixture()` and other commands       |
| `cypress/support/e2e.js`                       | Pre-built     | No changes needed                                    |
| `.github/workflows/ci.yml`                     | Pre-built     | Add GitHub Secrets only (see Phase 4)                |
| `performance-testing/test-plans/load-test.jmx` | Pre-built     | Run with JMeter (see Phase 3)                        |
| `api-testing/postman/*.json`                   | Pre-built     | Add your assertions in the Postman GUI (see Phase 2) |
| `cypress/e2e/features/*.feature`               | **You write** | Write Gherkin test scenarios                         |
| `cypress/support/step_definitions/*.steps.js`  | **You write** | Implement step definitions                           |

---

## Phase 1 — Layer 1: UI End-to-End Tests

**Estimated time:** 4–6 hours  
**Tools:** VS Code, Chrome, Cypress

### Step 1.1 — Read the Page Objects

Spend 20 minutes reading the pre-built page objects before writing any steps:

- `cypress/support/pages/LoginPage.js`
- `cypress/support/pages/ProductsPage.js`
- `cypress/support/pages/CartPage.js`
- `cypress/support/pages/CheckoutPage.js`

Each method has a comment explaining what it does. You will call these methods inside your step definitions. Also read `cypress/support/commands.js` — pay particular attention to `cy.loginWithFixture()`.

---

### Step 1.2 — Write the Login Feature File

**File:** `cypress/e2e/features/login.feature`

The file is open with 5 scenarios. Write the Gherkin steps for each one.

**Example of a completed scenario:**

```gherkin
Scenario: Successful login with valid credentials
  When I enter valid login credentials
  Then I should be logged in and see my username in the navbar
```

**Scenarios to complete:**

1. Successful login with valid credentials
2. Successful logout after login
3. Login fails with incorrect password
4. Login fails with an unregistered email address
5. Login fails when both fields are empty

Rules:

- Each step begins with `Given`, `When`, `Then`, or `And`
- Keep steps short and written in plain English
- Write all scenarios before starting the step definitions

---

### Step 1.3 — Implement Login Step Definitions

**File:** `cypress/support/step_definitions/login.steps.js`

The file already imports the `LoginPage` object and contains one complete working example (`Given('I am on the login page')`). Study that pattern, then write a matching step function for every step in your feature file.

**Pattern:**

```javascript
When("I enter valid login credentials", () => {
  cy.fixture("users").then((users) => {
    loginPage.login(users.validUser.email, users.validUser.password);
  });
});

Then("I should be logged in and see my username in the navbar", () => {
  loginPage.assertLoggedIn();
});
```

**Available LoginPage methods:**

| Method                                | Description                     |
| ------------------------------------- | ------------------------------- |
| `loginPage.navigate()`                | Go to the login page            |
| `loginPage.login(email, password)`    | Fill form and click login       |
| `loginPage.clickLogout()`             | Click the logout link           |
| `loginPage.assertLoggedIn()`          | Verify "Logged in as" in navbar |
| `loginPage.assertLoginError(message)` | Verify error message text       |
| `loginPage.assertLoggedOut()`         | Verify redirect to login page   |

---

### Step 1.4 — Verify Login Tests

```bash
npx cypress run --spec "cypress/e2e/features/login.feature" --headed
```

All 5 scenarios should pass. If a test fails, check `reports/cypress/screenshots/` for a screenshot of the failure.

---

### Step 1.5 — Write and Implement the Remaining Feature Files

Repeat Steps 1.2 and 1.3 for the following:

#### Product Feature

Files: `product.feature` → `product.steps.js`

Scenarios to write:

1. View all products on the products page
2. Search for a product and see results
3. Add a product to cart from the products page
4. Search with a keyword that returns no results

Key ProductsPage methods:

| Method                                   | Description                 |
| ---------------------------------------- | --------------------------- |
| `productsPage.navigate()`                | Go to /products             |
| `productsPage.searchForProduct(keyword)` | Type and submit a search    |
| `productsPage.addProductToCart(0)`       | Hover and add first product |
| `productsPage.assertOnProductsPage()`    | Verify heading and URL      |
| `productsPage.assertSearchResults()`     | Verify results appeared     |
| `productsPage.assertProductAddedModal()` | Verify the "Added!" modal   |

---

#### Cart Feature

Files: `cart.feature` → `cart.steps.js`

Scenarios to write:

1. View a product in the cart after adding it
2. Remove a product from the cart
3. Add multiple products to the cart
4. Cart is empty when no items have been added

The `Background` in `cart.feature` includes `Given I am logged in as a valid user`. Define this step in `cart.steps.js`:

```javascript
Given("I am logged in as a valid user", () => {
  cy.loginWithFixture();
});
```

Key CartPage methods:

| Method                            | Description                |
| --------------------------------- | -------------------------- |
| `cartPage.navigate()`             | Go to /view_cart           |
| `cartPage.removeItemAt(0)`        | Remove item at index       |
| `cartPage.assertCartIsNotEmpty()` | Cart table has items       |
| `cartPage.assertCartIsEmpty()`    | Empty cart message visible |
| `cartPage.assertItemCount(n)`     | Exactly n items in cart    |

---

#### Checkout Feature

Files: `checkout.feature` → `checkout.steps.js`

Scenarios to write:

1. View delivery address on the checkout page
2. Place a complete order with valid payment details
3. Guest user is prompted to login when attempting checkout

Completing the payment step — load card details from fixtures:

```javascript
When("I complete checkout with valid payment details", () => {
  cy.fixture("products").then((data) => {
    cartPage.clickProceedToCheckout();
    checkoutPage.addOrderComment(data.orderComment);
    checkoutPage.clickPlaceOrder();
    checkoutPage.completePayment(data.cardDetails);
  });
});
```

Key CheckoutPage methods:

| Method                                        | Description                        |
| --------------------------------------------- | ---------------------------------- |
| `checkoutPage.assertDeliveryAddressVisible()` | Address section is rendered        |
| `checkoutPage.addOrderComment(text)`          | Type a note in the comment box     |
| `checkoutPage.clickPlaceOrder()`              | Proceed to the payment page        |
| `checkoutPage.completePayment(cardDetails)`   | Fill payment form and submit       |
| `checkoutPage.assertOrderPlaced()`            | "Order Placed!" heading is visible |

---

### Step 1.6 — Run the Full UI Suite

```bash
npm run cy:run
```

Review failures in `reports/cypress/screenshots/`. Run in Firefox as well:

```bash
npm run cy:run:firefox
```

---

## Phase 2 — Layer 2: API Tests

**Estimated time:** 3–4 hours  
**Tools:** Postman Desktop, Newman CLI

### Step 2.1 — Import the Collection

1. Open Postman Desktop
2. Click **Import** and select: `api-testing/postman/AutomationExercise-API.postman_collection.json`
3. Import the environment: `api-testing/environments/dev.postman_environment.json`
4. Select **"AutomationExercise — DEV Environment"** from the top-right dropdown

### Step 2.2 — Explore the Endpoints Manually

Before writing assertions, send each request and read the response carefully. Understand the structure — which keys are present, what data types are returned, and what the `responseCode` field contains inside the body.

### Step 2.3 — Write Assertions in the Tests Tab

For each request, click the **Tests** tab and write assertions. The files contain `// YOUR CODE HERE` comments as guides.

**Assertion template:**

```javascript
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

const jsonData = pm.response.json();

pm.test("Response contains products array", function () {
  pm.expect(jsonData).to.have.property("products");
  pm.expect(jsonData.products.length).to.be.greaterThan(0);
});

pm.test("Response time is under 3000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(3000);
});
```

Write assertions for all 6 requests in the collection.

### Step 2.4 — Export the Updated Collection

After writing all assertions:

1. Right-click the collection name → **Export**
2. Select **Collection v2.1**
3. Save over the existing file at: `api-testing/postman/AutomationExercise-API.postman_collection.json`

### Step 2.5 — Run via Newman

```bash
npm run newman:run
```

Open `reports/newman/newman-report.html` in a browser. This is your API test evidence for the portfolio.

---

## Phase 3 — Layer 3: Performance Testing

**Estimated time:** 2–3 hours  
**Tools:** Apache JMeter

### Step 3.1 — Install JMeter

1. Download from [https://jmeter.apache.org/download_jmeter.cgi](https://jmeter.apache.org/download_jmeter.cgi)
2. Extract to a folder (e.g. `C:\jmeter`)
3. Run `bin\jmeter.bat` to open the GUI

### Step 3.2 — Open the Test Plan

1. In JMeter: **File → Open**
2. Select: `performance-testing/test-plans/load-test.jmx`

The test plan contains:

- **"Load Test — 50 Concurrent Users"** — enabled by default
- **"Stress Test — Ramp to 100 Users"** — disabled by default (enable separately)

### Step 3.3 — Run the Load Test

**GUI:** Click Run (or Ctrl+R). Watch the Summary Report and Aggregate Report listeners populate.

**Command line (recommended for clean results):**

```bash
jmeter -n -t performance-testing/test-plans/load-test.jmx -l performance-testing/results/load-test-results.jtl -e -o performance-testing/results/html-report
```

Record the following metrics and add them to the README results table:

- Average response time
- Throughput (requests/sec)
- Error percentage

### Step 3.4 — Run the Stress Test (Optional)

1. Right-click "Stress Test — Ramp to 100 Users" → Enable
2. Disable the Load Test thread group
3. Run and note the concurrency level where error rates begin climbing — this is the system's breaking point

---

## Phase 4 — Layer 4: CI/CD Pipeline

**Estimated time:** 1–2 hours  
**Tools:** GitHub

### Step 4.1 — Push to GitHub

```bash
git init
git add .
git commit -m "feat: complete QA automation framework — 4-layer testing suite"
git branch -M main
git remote add origin https://github.com/myekini/E-Commerce-App-Testing-.git
git push -u origin main
```

### Step 4.2 — Add GitHub Secrets

Navigate to **Settings → Secrets and Variables → Actions → New repository secret** and add:

| Secret Name      | Value                         |
| ---------------- | ----------------------------- |
| `VALID_EMAIL`    | `khadijah.test@qaproject.com` |
| `VALID_PASSWORD` | `Test@12345`                  |

These are injected securely into the CI pipeline and never exposed in logs.

### Step 4.3 — Verify the Pipeline

1. Go to the **Actions** tab on GitHub
2. The "QA Automation Suite — CI/CD Pipeline" workflow should be running
3. Confirm both jobs complete successfully
4. Download the artifacts to verify reports are being published

### Step 4.4 — Update the README Badge

1. In GitHub Actions, open your workflow and click the **...** menu → **Create status badge**
2. Copy the markdown
3. In `README.md`, the badge on line 3 is already pointing to the correct URL — confirm it matches your repository

---

## Completion Checklist

### Layer 1 — UI Tests

- [ ] Registered test account on AutomationExercise.com
- [ ] `login.feature` — 5 Gherkin scenarios written
- [ ] `login.steps.js` — All steps implemented
- [ ] `product.feature` — 4 scenarios written
- [ ] `product.steps.js` — All steps implemented
- [ ] `cart.feature` — 4 scenarios written
- [ ] `cart.steps.js` — All steps implemented
- [ ] `checkout.feature` — 3 scenarios written
- [ ] `checkout.steps.js` — All steps implemented
- [ ] `npm run cy:run` — all tests pass

### Layer 2 — API Tests

- [ ] Postman collection imported
- [ ] Assertions written for all 6 requests
- [ ] Collection exported and saved back to project
- [ ] `npm run newman:run` — all tests pass
- [ ] HTML report reviewed

### Layer 3 — Performance Tests

- [ ] JMeter installed
- [ ] Load test executed (50 users)
- [ ] Results recorded in README
- [ ] Screenshot of Summary Report saved

### Layer 4 — CI/CD

- [ ] All code pushed to GitHub
- [ ] GitHub Secrets added
- [ ] Pipeline runs successfully in GitHub Actions
- [ ] Status badge confirmed as live on README
- [ ] Artifacts downloadable from the Actions tab

### Documentation

- [ ] README updated with actual test results
- [ ] README updated with real bugs found
- [ ] README status badge updated

---

## Troubleshooting

| Problem                                                        | Solution                                                                                  |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `Cannot find module '@badeball/cypress-cucumber-preprocessor'` | Run `npm install`                                                                         |
| Cypress cannot find step definition                            | Verify step text matches the feature file exactly — spacing and case matter               |
| Login test fails — element not found                           | Open the app in Chrome DevTools and confirm the `[data-qa="login-email"]` selector exists |
| Newman fails with schema error                                 | Re-export collection from Postman as Collection v2.1                                      |
| CI pipeline fails — credentials error                          | Confirm secrets are named `VALID_EMAIL` and `VALID_PASSWORD` exactly                      |
| JMeter connection refused                                      | Check your internet connection; AutomationExercise.com may apply rate limits              |

---

## Reference Links

| Resource                         | URL                                                             |
| -------------------------------- | --------------------------------------------------------------- |
| Cypress Documentation            | https://docs.cypress.io                                         |
| Cucumber BDD Preprocessor Docs   | https://github.com/badeball/cypress-cucumber-preprocessor       |
| Newman Documentation             | https://github.com/postmanlabs/newman                           |
| Postman Test Scripts Guide       | https://learning.postman.com/docs/writing-scripts/test-scripts/ |
| JMeter Getting Started           | https://jmeter.apache.org/usermanual/get-started.html           |
| GitHub Actions Documentation     | https://docs.github.com/en/actions                              |
| AutomationExercise API Reference | https://automationexercise.com/api_list                         |
