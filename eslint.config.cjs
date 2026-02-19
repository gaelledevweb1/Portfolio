const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const cypressPlugin = require('eslint-plugin-cypress');

module.exports = [
  {
    ignores: ['node_modules/**', 'cypress/screenshots/**', 'cypress/videos/**','cypress/downloads/**','dist/**','coverage/**'],
  },
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        console: 'readonly',
        module: 'readonly',
        require: 'readonly',
        process: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
    },
    
  },
  {
    files: ['cypress/**/*.{js,ts}'],
    languageOptions: {
        parser: tsParser,
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        cy: 'readonly',
        Cypress: 'readonly',
        describe: 'readonly',
        it: 'readonly',
        specify: "readonly",
        before: 'readonly',
        beforeEach: 'readonly',
        after: 'readonly',
        afterEach: 'readonly',
        expect: 'readonly',
         assert: "readonly",
      },
    },
    plugins: {
      cypress: cypressPlugin,
    },
    rules: {
      "cypress/assertion-before-screenshot": "error",
      "cypress/no-assigning-return-values": "error",
      "cypress/no-async-before": "error",
      "cypress/no-async-tests": "error",
      "cypress/no-chained-get": "error",
      "cypress/no-debug": "error",
      "cypress/no-force": "error",
      "cypress/no-pause": "error",
      "cypress/no-unnecessary-waiting": "error",
      "cypress/no-xpath": "error",
      "cypress/require-data-selectors": "error",
      "cypress/unsafe-to-chain-command": "error",
    },
  },
  {
    files: ['cypress/pageObject/**/*.ts'],
    rules: {
      "cypress/require-data-selectors": "off",
    },
  },
];
