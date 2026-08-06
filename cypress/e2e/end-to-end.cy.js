import { faker } from '@faker-js/faker'

describe('Fluxo End to End de cadastro e login', () => {
  it('Deve cadastrar um usuário e realizar login com a conta criada', () => {
    const nome = faker.person.fullName()
    const email = faker.internet.email()
    const telefone = faker.phone.number()
    const senha = 'Teste@123'

    cy.visit('register.html')
    cy.preencherCadastro(nome, email, telefone, senha, senha)

    cy.url().should('include', 'dashboard')
    cy.get('#user-name').should('contain', nome)

    cy.clearLocalStorage()
    cy.visit('login.html')
    cy.login(email, senha)

    cy.get('#user-name')
      .should('be.visible')
      .and('contain', nome)
  })
})
