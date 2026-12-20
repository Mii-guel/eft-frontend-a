describe('Libros por género (GraphQL)', () => {
  it('muestra los géneros y los libros del primer género', () => {
    cy.visit('/libros');
    cy.get('[role="group"][aria-label="Filtrar por género"] button').should('have.length', 6);
    cy.contains('button', 'Ciencia ficción').should('have.attr', 'aria-pressed', 'true');
    cy.get('[data-testid="tarjeta-libro"]').should('have.length.greaterThan', 0);
  });

  it('muestra como máximo 10 libros por género', () => {
    cy.visit('/libros');
    cy.contains('button', 'Novela').click();
    cy.get('[data-testid="tarjeta-libro"]').should('have.length', 10);
    cy.get('[data-testid="contador-libros"]').should('contain', '10 libro(s) en Novela');
  });

  it('indica copias prestadas y disponibles, y los usuarios que tienen copias', () => {
    cy.visit('/libros');
    cy.contains('button', 'Novela').click();
    cy.contains('[data-testid="tarjeta-libro"]', 'Cien años de soledad').within(() => {
      cy.contains('Prestadas: 2');
      cy.contains('Disponibles: 3');
      cy.contains('ISBN 978-0-00-000002-8');
      cy.contains('button', 'Ver usuarios con copias prestadas').click();
      cy.contains('María González');
      cy.contains('Pedro Soto');
      cy.contains('button', 'Ocultar usuarios').click();
      cy.contains('Pedro Soto').should('not.exist');
    });
  });

  it('permite cambiar de género varias veces', () => {
    cy.visit('/libros');
    cy.contains('button', 'Fantasía').click();
    cy.get('[data-testid="contador-libros"]').should('contain', 'Fantasía');
    cy.contains('button', 'Poesía').click();
    cy.get('[data-testid="contador-libros"]').should('contain', 'Poesía');
    cy.contains('button', 'Fantasía').click();
    cy.get('[data-testid="contador-libros"]').should('contain', 'Fantasía');
  });

  it('muestra un error si GraphQL falla y permite reintentar', () => {
    cy.intercept({ method: 'POST', url: '/graphql', times: 1 }, { statusCode: 500, body: {} });
    cy.visit('/libros');
    cy.get('[role="alert"]').should('be.visible');
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid="tarjeta-libro"]').should('have.length.greaterThan', 0);
  });
});
