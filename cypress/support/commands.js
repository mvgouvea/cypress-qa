// @Assistente Codex adicionou este trecho:
// Disponibiliza comandos reutilizaveis de varredura visual em todos os testes.
import './scan-commands'

Cypress.Commands.add('loginDocflow360', () => {
  const username = Cypress.env('DOC360_USERNAME')
  const password = Cypress.env('DOC360_PASSWORD')
  const loginPath = Cypress.env('DOC360_LOGIN_PATH') || '/login'

  // @Assistente Codex adicionou este trecho:
  // Valida se as credenciais existem sem exibir usuario ou senha no log do Cypress.
  if (!username) {
    throw new Error('DOC360_USERNAME nao informado no cypress.env.json')
  }

  if (!password) {
    throw new Error('DOC360_PASSWORD nao informado no cypress.env.json')
  }

  cy.visit(loginPath)

  // @Assistente Codex adicionou este trecho:
  // Aguarda a tela de login carregar exibindo os campos de usuario e senha antes de preencher.
  cy.get('input[autocomplete="username"]', { timeout: 30000 }).should('be.visible')
  cy.get('input[autocomplete="current-password"]', { timeout: 30000 }).should('be.visible')

  // @Assistente Codex adicionou este trecho:
  // Preenche o campo de usuario pelo atributo autocomplete da tela de login.
  cy.get('input[autocomplete="username"]').clear().type(username)

  // @Assistente Codex adicionou este trecho:
  // Preenche o campo de senha pelo atributo autocomplete sem registrar a senha no log do Cypress.
  cy.get('input[autocomplete="current-password"]').clear().type(password, { log: false })

  // @Assistente Codex adicionou este trecho:
  // Clica no botao submit identificado pelo aria-label Entrar.
  cy.get('button[type="submit"][aria-label="Entrar"]').should('be.enabled').click()
})

Cypress.Commands.add('confirmarLoginDoc360', () => {
  // @Assistente Codex adicionou este trecho:
  // Confirma automaticamente que o login redirecionou para a pagina principal do sistema.
  cy.location('pathname', { timeout: 60000 }).should('eq', '/principal/home')

  // @Assistente Codex adicionou este trecho:
  // Confirma que a area autenticada renderizou algum conteudo apos o redirecionamento.
  cy.get('body', { timeout: 30000 }).should('be.visible')
})
