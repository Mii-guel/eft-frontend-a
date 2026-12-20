describe('Inicio y navegación', () => {
  it('muestra el inicio sin pedir login y con los totales de la biblioteca', () => {
    cy.visit('/');
    cy.contains('h1', 'Bienvenido a Lecturas para Todos');
    cy.get('[data-testid="totales"]').should('contain', '49').and('contain', 'Libros en catálogo');
  });

  it('navega entre las páginas con el menú', () => {
    cy.visit('/');
    cy.get('nav').contains('Usuarios y préstamos').click();
    cy.url().should('include', '/usuarios');
    cy.contains('h1', 'Usuarios y libros prestados');
    cy.get('nav').contains('Libros por género').click();
    cy.url().should('include', '/libros');
    cy.contains('h1', 'Libros por género literario');
    cy.get('nav').contains('Inicio').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('las tarjetas del inicio llevan a cada sección', () => {
    cy.visit('/');
    cy.contains('a', 'Datos obtenidos con REST').click();
    cy.url().should('include', '/usuarios');
    cy.go('back');
    cy.contains('a', 'Datos obtenidos con GraphQL').click();
    cy.url().should('include', '/libros');
  });

  it('muestra "página no encontrada" en una ruta que no existe', () => {
    cy.visit('/ruta-inexistente');
    cy.contains('h1', 'Página no encontrada');
    cy.contains('a', 'Volver al inicio').click();
    cy.contains('h1', 'Bienvenido');
  });
});
