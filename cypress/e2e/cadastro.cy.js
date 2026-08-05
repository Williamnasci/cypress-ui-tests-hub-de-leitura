import { faker } from '@faker-js/faker'
import cadastroPage from '../support/pages/cadastro-page'

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {
  beforeEach(() => {
    cadastroPage.visitarPaginaCadastro()
  })

  it('Deve fazer cadastro com sucesso, usando funcao JS', () => {
    const email = `teste${Date.now()}@teste.com`

    cy.get('#name').type('Fabio Araujo')
    cy.get('#email').type(email)
    cy.get('#phone').type('11987654321')
    cy.get('#password').type('Teste@123', { log: false })
    cy.get('#confirm-password').type('Teste@123', { log: false })
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
    cy.url().should('include', 'dashboard')
  })

  it('Deve fazer cadastro com sucesso, usando Faker', () => {
    const nome = faker.person.fullName()
    const email = faker.internet.email()

    cy.get('#name').type(nome)
    cy.get('#email').type(email)
    cy.get('#phone').type('11987654321')
    cy.get('#password').type('Teste@123', { log: false })
    cy.get('#confirm-password').type('Teste@123', { log: false })
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
    cy.url().should('include', 'dashboard')
    cy.get('#user-name').should('contain', nome)
  })

  it('Deve preencher cadastro com sucesso - Usando comando customizado', () => {
    const email = `teste${Date.now()}@teste.com`
    const nome = faker.person.fullName({ sex: 'male' })

    cy.preencherCadastro(nome, email, '11987654321', 'Teste@123', 'Teste@123')
    cy.url().should('include', 'dashboard')
  })

  it('Deve fazer cadastro com sucesso - Usando Page Objects', () => {
    const email = `teste${Date.now()}@teste.com`

    cadastroPage.preencherCadastro('Fabio Araujo', email, '11987654321', 'senha123', 'senha123')
    cy.url().should('include', 'dashboard')
  })

  it('Deve validar mensagem ao tentar cadastrar sem preencher nome', () => {
    cadastroPage.preencherCadastro('', 'fabio@teste.com', '11987654321', 'senha123', 'senha123')
    cy.get('#name').parent().find('.invalid-feedback')
      .should('contain', 'Nome deve ter pelo menos 2 caracteres')
  })
})
