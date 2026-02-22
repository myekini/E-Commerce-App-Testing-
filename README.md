# QA Automation Suite — Full-Stack Testing Framework

[![CI Pipeline](https://github.com/myekini/E-Commerce-App-Testing-/actions/workflows/ci.yml/badge.svg)](https://github.com/myekini/E-Commerce-App-Testing-/actions/workflows/ci.yml)
![Cypress](https://img.shields.io/badge/Cypress-17202C?style=flat&logo=cypress&logoColor=white)
![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?style=flat&logo=cucumber&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=flat&logo=postman&logoColor=white)
![JMeter](https://img.shields.io/badge/Apache%20JMeter-D22128?style=flat&logo=apache&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat&logo=githubactions&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

A production-grade, 4-layer QA automation framework covering UI end-to-end testing, REST API validation, performance testing, and CI/CD pipeline integration — built against a live e-commerce application.

**Author:** Khadijat Muhammad — QA Automation Engineer  
**Target Application:** [AutomationExercise.com](https://automationexercise.com) — a feature-rich e-commerce platform with a documented REST API  
**Coverage:** Authentication · Product Browsing · Shopping Cart · Checkout · Payment

---

## Table of Contents

1. [What This Project Tests](#what-this-project-tests)
2. [Architecture and Framework Layers](#architecture-and-framework-layers)
3. [Architectural Flow Diagram](#architectural-flow-diagram)
4. [Folder Structure](#folder-structure)
5. [Tech Stack](#tech-stack)
6. [Prerequisites](#prerequisites)
7. [Installation](#installation)
8. [Running Tests](#running-tests)
9. [CI/CD Pipeline](#cicd-pipeline)
10. [Test Results and Coverage](#test-results-and-coverage)
11. [Bugs Found During Testing](#bugs-found-during-testing)
12. [What I Would Add Next](#what-i-would-add-next)

---

## What This Project Tests

**Target:** [AutomationExercise.com](https://automationexercise.com) — a purpose-built e-commerce application with real UI flows and a documented REST API.

| User Journey         | Test Layer           | Scenarios                                           |
| -------------------- | -------------------- | --------------------------------------------------- |
| Login / Logout       | UI (Cypress)         | Valid login, invalid credentials, empty form        |
| Product Browsing     | UI (Cypress)         | View products, search by keyword, no-results search |
| Shopping Cart        | UI (Cypress)         | Add item, remove item, add multiple, empty cart     |
| Checkout and Payment | UI (Cypress)         | Full order flow, guest checkout prompt              |
| Authentication API   | API (Postman)        | Valid/invalid credential verification               |
| Products API         | API (Postman)        | List all, search, schema validation                 |
| User API             | API (Postman)        | Get user by email, data integrity                   |
| API Performance      | Performance (JMeter) | 50-user load test, 100-user stress test             |

---

## Architecture and Framework Layers

### Layer 1 — UI End-to-End Testing

**Stack:** Cypress · Cucumber BDD · Gherkin · Page Object Model · JavaScript

Tests are written in plain-English Gherkin, readable by non-technical stakeholders, then implemented as Cypress step definitions. All page interactions are abstracted into Page Objects, making tests maintainable and selector changes zero-impact across the suite.

```
Feature File (Gherkin) → Step Definitions (JavaScript) → Page Objects → Browser
```

### Layer 2 — API Testing

**Stack:** Postman · Newman CLI · JavaScript test scripts · HTML Reporter

A Postman collection validates all key REST endpoints independently of the UI. Tests check status codes, response schema, data integrity, and response times. Newman integrates the collection into the CI/CD pipeline for automated headless execution.

```
Postman Collection → Newman CLI → HTML Report → CI/CD Artifact
```

### Layer 3 — Performance Testing

**Stack:** Apache JMeter · HTTP Sampler · Thread Groups · Listeners

Load tests simulate real concurrent user traffic on the most critical endpoints (product listing, authentication). A stress test ramps to 100 users to identify breaking points. Results document average response times, throughput, and error rates under load.

```
JMeter Test Plan (.jmx) → Thread Groups (50 / 100 users) → Listeners → .jtl Reports
```

### Layer 4 — CI/CD Pipeline

**Stack:** GitHub Actions · YAML · Newman · Cypress Headless

Every push and pull request automatically triggers the pipeline. Cypress runs headlessly in Chrome. Newman executes the API collection. Both jobs upload test artifacts. A live status badge on this README reflects the current pass/fail state.

```
Code Push → GitHub Actions → [Cypress Job | Newman Job] → Artifacts → Status Badge
```

---

## Architectural Flow Diagram

```mermaid
flowchart TD
    DEV([Developer / Khadijat]) -->|git push / pull request| GH

    subgraph GH["GitHub Actions CI/CD Pipeline"]
        direction TB
        TRIGGER["Workflow Triggered\n.github/workflows/ci.yml"]
        TRIGGER --> JOB1
        TRIGGER --> JOB2

        subgraph JOB1["Layer 1 — Cypress UI Tests"]
            direction TB
            F1[login.feature] --> SD1[login.steps.js]
            F2[product.feature] --> SD2[product.steps.js]
            F3[cart.feature] --> SD3[cart.steps.js]
            F4[checkout.feature] --> SD4[checkout.steps.js]
            SD1 & SD2 & SD3 & SD4 --> POM["Page Object Model\nLoginPage · ProductsPage\nCartPage · CheckoutPage"]
            POM -->|Controls| BROWSER["Headless Chrome\nautomationexercise.com"]
        end

        subgraph JOB2["Layer 2 — Newman API Tests"]
            direction TB
            COL["Postman Collection\nAutomationExercise-API"] --> ENV["Environment Variables\ndev.postman_environment.json"]
            ENV --> NW["Newman CLI Runner"]
            NW --> ENDPOINTS["REST API Endpoints\n/verifyLogin · /productsList\n/brandsList · /getUserDetailByEmail"]
        end

        JOB1 & JOB2 --> SUMMARY["Pipeline Summary Job"]
        SUMMARY --> ARTIFACTS["Pipeline Artifacts\nScreenshots · Videos · HTML Reports"]
        SUMMARY --> BADGE["README Status Badge"]
    end

    subgraph L3["Layer 3 — Performance Testing (Local)"]
        direction LR
        JMX["load-test.jmx"] --> TG1["Thread Group\n50 Users · 30s Ramp"]
        JMX --> TG2["Stress Group\n100 Users · 60s Ramp"]
        TG1 & TG2 --> API_PERF["Target: /api/productsList\n/api/verifyLogin"]
        API_PERF --> JREPORTS["JMeter Reports\nAvg Response · Throughput\nError Rate"]
    end

    subgraph APP["Target Application"]
        direction TB
        UI_APP["AutomationExercise.com\nUI — Login · Products · Cart · Checkout"]
        REST_API["REST API\n/api/*"]
    end

    BROWSER -->|HTTP Requests| UI_APP
    ENDPOINTS -->|HTTP Requests| REST_API
    API_PERF -->|HTTP Load| REST_API
```

---

## Folder Structure

```
E-Commerce App Testing (Upgraded)/
│
├── .github/
│   └── workflows/
│       └── ci.yml                          # GitHub Actions pipeline definition
│
├── cypress/
│   ├── e2e/
│   │   └── features/                       # Gherkin test scenarios
│   │       ├── login.feature
│   │       ├── product.feature
│   │       ├── cart.feature
│   │       └── checkout.feature
│   │
│   ├── fixtures/
│   │   ├── users.json                      # Test user data
│   │   └── products.json                   # Product search terms and payment data
│   │
│   └── support/
│       ├── pages/                          # Page Object Model
│       │   ├── BasePage.js                 # Base class with shared utilities
│       │   ├── LoginPage.js
│       │   ├── ProductsPage.js
│       │   ├── CartPage.js
│       │   └── CheckoutPage.js
│       │
│       ├── step_definitions/               # Cypress step implementations
│       │   ├── login.steps.js
│       │   ├── product.steps.js
│       │   ├── cart.steps.js
│       │   └── checkout.steps.js
│       │
│       ├── commands.js                     # Custom Cypress commands
│       └── e2e.js                          # Support file entry point
│
├── api-testing/
│   ├── postman/
│   │   └── AutomationExercise-API.postman_collection.json
│   └── environments/
│       ├── dev.postman_environment.json
│       └── staging.postman_environment.json
│
├── performance-testing/
│   ├── test-plans/
│   │   └── load-test.jmx                  # JMeter test plan (50 and 100 user scenarios)
│   └── results/                           # Generated .jtl result files (gitignored)
│
├── reports/
│   ├── cypress/                           # Screenshots and videos (gitignored)
│   └── newman/                            # Newman HTML reports (gitignored)
│
├── cypress.config.js
├── package.json
├── .gitignore
├── IMPLEMENTATION_GUIDE.md
└── README.md
```

---

## Tech Stack

| Tool                                                                                                 | Version | Purpose                            |
| ---------------------------------------------------------------------------------------------------- | ------- | ---------------------------------- |
| [Cypress](https://cypress.io)                                                                        | ^13.x   | UI end-to-end test runner          |
| [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) | ^20.x   | Cucumber/Gherkin BDD integration   |
| [Newman](https://github.com/postmanlabs/newman)                                                      | ^6.x    | CLI runner for Postman collections |
| [newman-reporter-htmlextra](https://github.com/DannyDainton/newman-reporter-htmlextra)               | ^1.23.x | HTML reporting for Newman          |
| [Apache JMeter](https://jmeter.apache.org/)                                                          | 5.6.x   | Performance and load testing       |
| [GitHub Actions](https://docs.github.com/en/actions)                                                 | —       | CI/CD pipeline automation          |
| JavaScript (ES6+)                                                                                    | —       | Test scripting language            |

---

## Prerequisites

| Requirement                                                    | Version | Verify                     |
| -------------------------------------------------------------- | ------- | -------------------------- |
| Node.js                                                        | >= 18.x | `node --version`           |
| npm                                                            | >= 9.x  | `npm --version`            |
| Git                                                            | Any     | `git --version`            |
| [Apache JMeter](https://jmeter.apache.org/download_jmeter.cgi) | 5.6.x   | `jmeter --version`         |
| [Postman Desktop](https://www.postman.com/downloads/)          | Any     | Optional — for GUI editing |

> JMeter is only required for Layer 3. Layers 1, 2, and 4 only require Node.js.

---

## Installation

```bash
# Clone the repository
git clone https://github.com/myekini/E-Commerce-App-Testing-.git
cd "E-Commerce App Testing (Upgraded)"

# Install all dependencies
npm install

# Verify Cypress is installed correctly
npx cypress verify
```

---

## Running Tests

### Layer 1 — Cypress UI Tests

```bash
# Open interactive test runner
npm run cy:open

# Run all tests headlessly (Chrome)
npm run cy:run

# Run headlessly in Firefox
npm run cy:run:firefox

# Run a specific feature file
npx cypress run --spec "cypress/e2e/features/login.feature"
```

### Layer 2 — API Tests (Newman)

```bash
# Run against DEV environment (generates HTML report)
npm run newman:run

# Run against STAGING environment
npm run newman:staging
```

### Layer 3 — Performance Tests (JMeter)

```bash
# Run load test headlessly
jmeter -n \
  -t performance-testing/test-plans/load-test.jmx \
  -l performance-testing/results/load-test-results.jtl \
  -e -o performance-testing/results/html-report

# Open JMeter GUI to view or edit the test plan
jmeter -t performance-testing/test-plans/load-test.jmx
```

### Run All (Layers 1 + 2)

```bash
npm run test:all
```

---

## CI/CD Pipeline

The GitHub Actions pipeline (`.github/workflows/ci.yml`) triggers automatically on every push to `main`/`develop` and every pull request to `main`.

### Pipeline Structure

```
Push → GitHub Actions
         ├── Job 1: Cypress UI Tests (headless Chrome)
         │         Uploads: screenshots (on failure), videos
         ├── Job 2: Newman API Tests
         │         Uploads: HTML report artifact
         └── Job 3: Pipeline Summary (pass / fail)
```

### Required GitHub Secrets

Navigate to **Settings → Secrets and Variables → Actions** and add:

| Secret Name      | Value                              |
| ---------------- | ---------------------------------- |
| `VALID_EMAIL`    | Your registered test user email    |
| `VALID_PASSWORD` | Your registered test user password |

### Pipeline Artifacts

After each run, download reports from the **Actions** tab:

- `cypress-screenshots` — Screenshots of failed test steps
- `cypress-videos` — Full test execution recordings
- `newman-html-report` — Detailed API test report

---

## Test Results and Coverage

> Update this section with your actual results after running the full test suite.

### Layer 1 — UI Test Coverage

| Feature              | Scenarios | Status |
| -------------------- | --------- | ------ |
| Authentication       | 5         | —      |
| Product Browsing     | 4         | —      |
| Cart Management      | 4         | —      |
| Checkout and Payment | 3         | —      |
| **Total**            | **16**    | —      |

### Layer 2 — API Test Coverage

| Endpoint                     | Method | Assertions | Status |
| ---------------------------- | ------ | ---------- | ------ |
| `/api/verifyLogin`           | POST   | 4          | —      |
| `/api/verifyLogin` (invalid) | POST   | 3          | —      |
| `/api/productsList`          | GET    | 5          | —      |
| `/api/searchProduct`         | POST   | 3          | —      |
| `/api/brandsList`            | GET    | 4          | —      |
| `/api/getUserDetailByEmail`  | GET    | 3          | —      |

### Layer 3 — Performance Results

> Replace with actual JMeter results after running the load test.

| Metric                | Load Test (50 users) | Stress Test (100 users) |
| --------------------- | -------------------- | ----------------------- |
| Average Response Time | — ms                 | — ms                    |
| 90th Percentile       | — ms                 | — ms                    |
| Throughput            | — req/sec            | — req/sec               |
| Error Rate            | — %                  | — %                     |

---

## Bugs Found During Testing

> Document any defects discovered while building and executing this test suite.

| #   | Description                                                                                       | Severity | Layer    | Status |
| --- | ------------------------------------------------------------------------------------------------- | -------- | -------- | ------ |
| 1   | Error message for wrong password and unregistered email is identical — no user-facing distinction | Medium   | UI + API | Open   |
| 2   | Add further findings here                                                                         | —        | —        | —      |

---

## What I Would Add Next

1. **Cross-browser matrix** — Run tests in parallel across Chrome, Firefox, and Edge using a GitHub Actions matrix strategy
2. **Visual regression testing** — Integrate Percy or Applitools to detect unintended UI changes between deployments
3. **API contract testing** — Add Pact.io for consumer-driven contract validation between frontend and backend
4. **Test data management** — Implement a setup/teardown API layer to create and clean test accounts programmatically rather than relying on shared credentials
5. **Accessibility testing** — Integrate `cypress-axe` to run automated WCAG compliance checks as part of every UI test run
6. **JMeter CI integration** — Add performance tests into the GitHub Actions pipeline to automate regression detection on critical endpoints

---

**Built by Khadijat Muhammad** — QA Automation Engineer
