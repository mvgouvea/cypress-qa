const { defineConfig } = require("cypress");

// Assistente Codex adicionou este trecho para carregar configuracoes locais do cypress.env.json quando ele existir.
// Isso permite usar URL, usuario e senha em arquivo local ignorado pelo Git, sem expor dados no repositorio.
let localEnv = {};

try {
  localEnv = require("./cypress.env.json");
} catch (error) {
  localEnv = {};
}

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    // Assistente Codex adicionou este trecho para definir a URL base usando variavel de ambiente ou cypress.env.json local.
    baseUrl: process.env.DOCFLOW360_URL || localEnv.DOCFLOW360_URL,
    // Assistente Codex adicionou este trecho para padronizar a resolucao desktop durante a varredura visual.
    viewportWidth: 1366,
    viewportHeight: 768,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
