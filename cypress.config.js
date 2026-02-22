const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    // ─────────────────────────────────────────
    //  Target Application
    // ─────────────────────────────────────────
    baseUrl: "https://automationexercise.com",

    // ─────────────────────────────────────────
    //  Test & Support File Paths
    // ─────────────────────────────────────────
    specPattern: "cypress/e2e/features/**/*.feature",
    supportFile: "cypress/support/e2e.js",
    fixturesFolder: "cypress/fixtures",

    // ─────────────────────────────────────────
    //  Reporting
    // ─────────────────────────────────────────
    screenshotsFolder: "reports/cypress/screenshots",
    videosFolder: "reports/cypress/videos",
    video: true,
    screenshotOnRunFailure: true,

    // ─────────────────────────────────────────
    //  Timeouts
    // ─────────────────────────────────────────
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    requestTimeout: 15000,
    responseTimeout: 15000,

    // ─────────────────────────────────────────
    //  Viewport
    // ─────────────────────────────────────────
    viewportWidth: 1280,
    viewportHeight: 720,

    // ─────────────────────────────────────────
    //  Cucumber BDD + esbuild Preprocessor
    // ─────────────────────────────────────────
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin.default(config)],
        }),
      );
      return config;
    },

    // ─────────────────────────────────────────
    //  Environment Variables
    // ─────────────────────────────────────────
    env: {
      // Test user credentials — matches cypress/fixtures/users.json
      VALID_EMAIL: "khadijah.test@qaproject.com",
      VALID_PASSWORD: "Test@12345",
    },
  },
});
