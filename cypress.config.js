// cypress.config.js - VERSI YANG BENAR

const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");

// Ganti 'import' menjadi 'require'
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const createEsbuildPlugin = require('@badeball/cypress-cucumber-preprocessor/esbuild').default; // PENTING: Tambahkan .default

module.exports = defineConfig({
  retries: { // Retry when error with max retries 3 times
    experimentalStrategy: 'detect-flake-but-always-fail',
    experimentalOptions: {
      maxRetries: 1,
      stopIfAnyPassed: true,
    },
    // you must also explicitly set openMode and runMode to
    // either true or false when using experimental retries
    openMode: true,
    runMode: true,
  },
  e2e: {
    experimentalRunAllSpecs: true, // Run all specs //npx cypress run
    viewportWidth: 1920,
    viewportHeight: 1080,
    baseUrl: "https://oid.bti.id:9909/", // staging
    chromeWebSecurity: false, // bypass invalid certificate
    video: true,
    videoCompression: 32,
    videoUploadOnPasses: true,
    reporter: require.resolve("@badeball/cypress-cucumber-preprocessor/pretty-reporter"),
    screenshotOnRunFailure: true,
    specPattern: "cypress/e2e/features/*.feature",
    
    // Pastikan setupNodeEvents ini berjalan lancar
    async setupNodeEvents(on, config) {
          // 1. Daftarkan plugin Cucumber
          await addCucumberPreprocessorPlugin(on, config);
          
          // 2. Daftarkan preprocessor (bundler) file
          on(
            "file:preprocessor",
            createBundler({
              plugins: [createEsbuildPlugin(config)],
            })
          );
          
          // 3. Wajib: Kembalikan config
          return config;
        },
      },
});