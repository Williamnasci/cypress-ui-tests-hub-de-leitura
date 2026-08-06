# Automacao de UI com Cypress - Hub de Leitura

Projeto academico de automacao dos fluxos de cadastro e login do Hub de Leitura, executado exclusivamente no ambiente local.

## Pre-requisitos

- Node.js 18 ou superior
- npm
- Hub de Leitura instalado separadamente

## Hub de Leitura

Em outro terminal, inicie a aplicacao conforme as instrucoes do projeto `hub-de-leitura-integrado`:

```bash
npm install
npm start
```

O endereco esperado e `http://localhost:3000/`.

## Instalacao

```bash
npm install
```

## Execucao

Abrir o Cypress:

```bash
npm run cypress:open
```

Executar todos os testes em modo headless:

```bash
npm test
```

Os testes estao em `cypress/e2e`.

## Resultado validado

Validacao local realizada com Node.js 18.20.8 e Cypress 13.17.0:

- 9 testes executados
- 9 testes aprovados
- 0 testes reprovados
- 31 segundos de testes
- ambiente utilizado: `http://localhost:3000/`

## Problemas observados no modo mobile

Durante a validação manual em uma resolução mobile, foram observados alguns problemas de responsividade no Hub de Leitura:

- os botões "Usar" ultrapassam os limites dos cartões das contas de teste na tela de login;
- o indicador de tempo da sessão fica sobre o logotipo e o título no dashboard administrativo;
- na gestão de livros, o cabeçalho encobre parte dos filtros e a área "Lista de Livros" apresenta elementos sobrepostos e valores como `NaN` e `undefined`.

Esses comportamentos pertencem à aplicação usada como ambiente de testes e não ao projeto Cypress. Uma possível evolução da automação seria adicionar verificações de responsividade como estas:

```javascript
describe('Responsividade em dispositivos móveis', () => {
  beforeEach(() => {
    cy.viewport(375, 812)
  })

  it('Deve manter os botões das contas de teste dentro dos cartões', () => {
    cy.visit('login.html')

    cy.get('.demo-account').each(($cartao) => {
      cy.wrap($cartao).find('.btn-demo').then(($botao) => {
        const cartao = $cartao[0].getBoundingClientRect()
        const botao = $botao[0].getBoundingClientRect()

        expect(botao.left).to.be.at.least(cartao.left)
        expect(botao.right).to.be.at.most(cartao.right)
      })
    })
  })

  it('Não deve exibir dados inválidos no resumo dos livros', () => {
    cy.visit('login.html')
    cy.login('admin@biblioteca.com', 'admin123')
    cy.visit('admin-books.html')

    cy.get('#showing-results')
      .should('be.visible')
      .and('not.contain', 'NaN')
      .and('not.contain', 'undefined')
  })
})
```

O código acima é apenas um exemplo de cobertura futura e não faz parte da suíte executada nesta entrega.

## Exercício 2 - Fluxo End to End

O arquivo `cypress/e2e/end-to-end.cy.js` cobre, em um único teste, o fluxo completo solicitado:

1. geração de dados fictícios com Faker;
2. cadastro de um novo usuário;
3. validação do cadastro no dashboard;
4. acesso à página de login;
5. login com a conta recém-cadastrada;
6. validação do usuário autenticado.

O fluxo utiliza os comandos customizados `cy.preencherCadastro()` e `cy.login()`.

Para executar somente o Exercício 2:

```bash
npx cypress run --spec cypress/e2e/end-to-end.cy.js
```

Resultado da validação local: 1 teste executado e aprovado.
