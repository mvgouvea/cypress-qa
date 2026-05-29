const defaultVisualAttributes = ['aria-label', 'placeholder', 'title', 'alt', 'value']

Cypress.Commands.add('scanVisualTerms', (terms, options = {}) => {
  // @Assistente Codex adicionou este trecho:
  // Normaliza termos para permitir busca sem diferenciar maiusculas/minusculas.
  const normalizedTerms = terms.map((term) => term.toLowerCase())
  const attributes = options.attributes || defaultVisualAttributes
  const screenshotOnFound = options.screenshotOnFound ?? true

  // @Assistente Codex adicionou este trecho:
  // Procura os termos no texto visivel da pagina atual.
  cy.get('body').then(($body) => {
    const visibleText = $body.text().toLowerCase()

    normalizedTerms.forEach((term) => {
      const found = visibleText.includes(term)

      cy.log(`${term}: ${found ? 'encontrado no texto visivel' : 'nao encontrado no texto visivel'}`)

      if (found && screenshotOnFound) {
        cy.screenshot(`termo-encontrado-texto-${term}`)
      }
    })
  })

  // @Assistente Codex adicionou este trecho:
  // Procura os termos em atributos visuais comuns dos elementos da pagina.
  cy.get('body *').then(($elements) => {
    const foundAttributes = []

    $elements.each((index, element) => {
      const $element = Cypress.$(element)

      attributes.forEach((attribute) => {
        const value = $element.attr(attribute)

        if (!value) {
          return
        }

        normalizedTerms.forEach((term) => {
          if (value.toLowerCase().includes(term)) {
            foundAttributes.push({
              term,
              attribute,
              value
            })
          }
        })
      })
    })

    cy.log(`Ocorrencias em atributos: ${JSON.stringify(foundAttributes)}`)
  })
})
