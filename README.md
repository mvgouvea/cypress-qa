# scan-spa-cy-6873

Projeto Cypress para apoiar o item 6873 - Parametrizar nome do produto e titular comercial no SPA via configuracao.

## Configuracoes adicionadas pelo assistente Codex

O assistente Codex adicionou a configuracao `baseUrl` em `cypress.config.js` para permitir que os testes usem rotas relativas do produto, como `/principal/home`, sem repetir a URL completa.

O assistente Codex adicionou `viewportWidth` e `viewportHeight` em `cypress.config.js` para padronizar a resolucao desktop durante a varredura visual.

O assistente Codex adicionou `screenshotsFolder` em `cypress.config.js` para salvar screenshots gerados pelo Cypress em `reports/screenshots`.

O assistente Codex adicionou os scripts abaixo em `package.json` para facilitar a execucao do Cypress:

```bash
npm run cy:open
npm run cy:run
npm run cy:run:edge
```

O assistente Codex adicionou o arquivo `cypress.env.example.json` como modelo para credenciais locais. Copie esse arquivo para `cypress.env.json` e preencha os campos:

```json
{
  "DOC360_URL": "https://url-do-ambiente",
  "DOC360_USERNAME": "seu_usuario",
  "DOC360_PASSWORD": "sua_senha",
  "DOC360_LOGIN_PATH": "/login"
}
```

O arquivo real `cypress.env.json` foi incluido no `.gitignore` para evitar versionar credenciais.

O assistente Codex ajustou o `cypress.config.js` para buscar a URL base nesta ordem:

1. Variavel de ambiente `DOC360_URL` definida no terminal.
2. Campo `DOC360_URL` no arquivo local `cypress.env.json`.

Exemplo de uso temporario pelo PowerShell:

```powershell
$env:DOC360_URL="https://url-do-ambiente"; npm run cy:open
```

O assistente Codex adicionou o comando `cy.loginDocflow360()` em `cypress/support/commands.js` para centralizar o login do sistema nos testes.

O assistente Codex adicionou as pastas `cypress/e2e/1-getting-started/` e `cypress/e2e/2-advanced-examples/` no `.gitignore` para manter temporariamente os testes de exemplo gerados pelo Cypress fora do versionamento. Esses exemplos ficam apenas como consulta local e serao removidos ou substituidos quando os testes E2E reais do item 6873 forem criados.

## Regra de manutencao

Toda alteracao futura feita pelo assistente Codex em arquivos de codigo deve incluir comentario indicando que o trecho foi adicionado pelo assistente Codex e explicando o que o trecho faz, quando o formato do arquivo permitir comentarios.
