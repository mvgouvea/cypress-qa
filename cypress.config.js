const { defineConfig } = require("cypress");

// @Assistente Codex adicionou este trecho:
// Carrega configuracoes locais do cypress.env.json quando ele existir, mantendo URL, usuario e senha fora do repositorio.
let localEnv = {};

try {
  localEnv = require("./cypress.env.json");
} catch (error) {
  localEnv = {};
}

module.exports = defineConfig({
  projectId: 'o8k88a',
  //allowCypressEnv: false,
  // @Assistente Codex adicionou este trecho:
  // Direciona screenshots gerados pelo Cypress para a pasta reports/screenshots.
  screenshotsFolder: 'reports/screenshots',

  e2e: {
    // @Assistente Codex adicionou este trecho:
    // Define a URL base usando variavel de ambiente ou cypress.env.json local.
    baseUrl: process.env.DOC360_URL || localEnv.DOC360_URL,
    // @Assistente Codex adicionou este trecho:
    // Padroniza a resolucao desktop durante a varredura visual.
    viewportWidth: 1366,
    viewportHeight: 768,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
