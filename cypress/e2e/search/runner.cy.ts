describe('Aparat Search', () => {
  beforeEach(() => {
    cy.visit('/home')
  })

  it('Scenario #1: Should search for a term and display matching results', () => {
    const term = Cypress.env('SEARCH_TERM')

    cy.intercept({
      method: 'GET',
      url: '/api/fa/v1/video/video/suggest_text/text/*'
    }).as('SEARCH_API')

    cy.intercept({
      method: 'GET',
      url: '/api/fa/v1/video/video/search_mix/text/*'
    }).as('LISTING_API')

    cy.get('#search-input')
      .click()
      .type(term)

    cy.wait('@SEARCH_API').then(({ response }) => {
      if (!response) return

      expect(response.statusCode)
        .to.eq(200)

      expect(response.body.data)
        .to.be.an('array')
        .and.to.have.length.greaterThan(0)

      cy.get('button.suggestion')
        .first()
        .click()
    })

    cy.wait('@LISTING_API').then(({ response }) => {
      if (!response) return

      expect(response.statusCode)
        .to.eq(200)

      expect(response.body.data)
        .to.be.an('array')
        .and.to.have.length.greaterThan(0)

      cy.get('.main-content .grid-item:first-child > div')
        .click()
    })
  })
})
