const visualTerms = ['docflow', 'get-vet', 'dataeasy']

describe('Scan visual - Pagina publica', () => {
  it('deve procurar termos visuais na tela inicial', () => {
    // @Assistente Codex adicionou este trecho:
    // Acessa a pagina inicial antes da varredura visual.
    cy.visit('/')

    // @Assistente Codex adicionou este trecho:
    // Reutiliza a varredura visual de termos no texto e atributos da tela.
    cy.scanVisualTerms(visualTerms)
  })
})
