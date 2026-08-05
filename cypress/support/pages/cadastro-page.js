class CadastroPage {
  visitarPaginaCadastro() {
    cy.visit('register.html')
  }

  preencherCadastro(nome, email, telefone, senha, confirmacaoSenha) {
    if (nome) cy.get('#name').type(nome)
    cy.get('#email').type(email)
    cy.get('#phone').type(telefone)
    cy.get('#password').type(senha, { log: false })
    cy.get('#confirm-password').type(confirmacaoSenha, { log: false })
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
  }
}

export default new CadastroPage()
