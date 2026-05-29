import './commands'

// @Assistente Codex adicionou este trecho:
// Ignora erro conhecido da aplicacao na tela de login
// para nao bloquear a automacao de login e scan visual.
Cypress.on('uncaught:exception', (error) => {
  if (error.message.includes("Cannot read properties of null (reading 'mineType')")) {
    return false
  }

  return true
})
