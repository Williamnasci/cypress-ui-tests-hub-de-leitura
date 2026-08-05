import usuario from '../fixtures/usuario.json'

describe('Funcionalidade: Login', () => {
  const validarUsuarioAutenticado = () => {
    cy.get('#user-name')
      .should('be.visible')
      .and('not.contain', 'Carregando')
  }

  beforeEach(() => {
    cy.visit('login.html')
  })

  it('Deve fazer login com sucesso', () => {
    cy.get('#email').type('usuario@teste.com')
    cy.get('#password').type('user123', { log: false })
    cy.get('#login-btn').click()
    cy.url().should('include', 'dashboard')
    validarUsuarioAutenticado()
  })

  it('Deve fazer login com sucesso - Usando comando customizado', () => {
    cy.login('usuario@teste.com', 'user123')
    validarUsuarioAutenticado()
  })

  it('Deve fazer login com sucesso com conta Admin - Usando comando customizado', () => {
    cy.login('admin@biblioteca.com', 'admin123')
    cy.contains('Acesso restrito a administradores').should('be.visible')
  })

  it('Deve fazer login com sucesso - Usando importacao da massa de dados', () => {
    cy.login(usuario.email, usuario.senha)
    validarUsuarioAutenticado()
  })
})
