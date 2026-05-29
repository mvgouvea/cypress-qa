describe('Doc360 - Login', () => {
  it('deve acessar o sistema com as credenciais locais', () => {
    // @Assistente Codex adicionou este trecho:
    // Executa o login usando dados do cypress.env.json local.
    cy.loginDocflow360()

    // @Assistente Codex adicionou este trecho:
    // Registra evidencia visual logo apos enviar o formulario de login.
    cy.screenshot('apos-enviar-login-doc360')

    // @Assistente Codex adicionou este trecho:
    // Valida automaticamente que o login chegou na pagina principal esperada.
    cy.confirmarLoginDoc360()

    // @Assistente Codex adicionou este trecho:
    // Registra evidencia visual da pagina principal autenticada.
    cy.screenshot('login-doc360-confirmado')
  })
})
