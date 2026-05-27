// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Assistente Codex adicionou este comando para centralizar o login no Docflow 360 usando credenciais locais do cypress.env.json.
// O comando acessa a rota de login, preenche usuario/senha e envia o formulario para reutilizacao nos testes E2E.
Cypress.Commands.add('loginDocflow360', () => {
  const username = Cypress.env('DOCFLOW360_USERNAME')
  const password = Cypress.env('DOCFLOW360_PASSWORD')
  const loginPath = Cypress.env('DOCFLOW360_LOGIN_PATH') || '/login'

  expect(username, 'DOCFLOW360_USERNAME em cypress.env.json').to.be.a('string').and.not.be.empty
  expect(password, 'DOCFLOW360_PASSWORD em cypress.env.json').to.be.a('string').and.not.be.empty

  cy.visit(loginPath)
  cy.get('input[type="text"], input[name="username"], input[name="login"], input[name="usuario"]').first().type(username)
  cy.get('input[type="password"]').first().type(password, { log: false })
  cy.get('button[type="submit"], button').contains(/entrar|login|acessar/i).click()
})
