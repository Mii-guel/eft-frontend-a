describe('Usuarios y libros prestados (REST)', () => {
  it('lista los usuarios con sus libros, autor, ISBN y fechas', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid="tarjeta-usuario"]').should('have.length', 8);
    cy.contains('[data-testid="tarjeta-usuario"]', 'María González').within(() => {
      cy.contains('Cien años de soledad');
      cy.contains('ISBN 978-0-00-000002-8');
      cy.contains('Préstamo: 20-11-2026 · Devolución: 04-12-2026');
      cy.contains('Prestado');
      cy.contains('Devuelto');
    });
  });

  it('busca usuarios por nombre (sin importar tildes) y avisa si no hay resultados', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid="tarjeta-usuario"]').should('have.length', 8);
    cy.get('#buscar-usuario').type('maria');
    cy.get('[data-testid="tarjeta-usuario"]').should('have.length', 1).and('contain', 'María González');
    cy.get('#buscar-usuario').clear().type('zzzz');
    cy.contains('Ningún usuario coincide con la búsqueda.');
  });

  it('muestra un error si el servidor falla y permite reintentar', () => {
    cy.intercept({ method: 'GET', url: '/api/usuarios', times: 1 }, { statusCode: 500, body: {} });
    cy.visit('/usuarios');
    cy.get('[role="alert"]').should('contain', 'No pudimos cargar la información');
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid="tarjeta-usuario"]').should('have.length', 8);
  });
});
