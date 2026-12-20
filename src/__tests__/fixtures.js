export const libroA = {
  isbn: '978-0-00-000002-8',
  titulo: 'Cien años de soledad',
  autor: 'Gabriel García Márquez',
  genero: 'Novela',
  copiasTotales: 5
};
export const libroB = {
  isbn: '978-0-00-000024-0',
  titulo: 'El hobbit',
  autor: 'J. R. R. Tolkien',
  genero: 'Fantasía',
  copiasTotales: 5
};

export const usuariosApi = [
  {
    id: 1,
    nombre: 'María González',
    correo: 'maria@correo.cl',
    prestamos: [
      { libro: libroA, fechaPrestamo: '2026-11-20', fechaDevolucion: '2026-12-04', devuelto: false },
      { libro: libroB, fechaPrestamo: '2026-11-02', fechaDevolucion: '2026-11-16', devuelto: true }
    ]
  },
  { id: 2, nombre: 'Pedro Soto', correo: 'pedro@correo.cl', prestamos: [] }
];

export const librosGraphQL = [
  {
    ...libroA,
    copiasPrestadas: 2,
    copiasDisponibles: 3,
    prestamosActivos: [
      { fechaPrestamo: '2026-11-20', fechaDevolucion: '2026-12-04', usuario: { id: 1, nombre: 'María González' } },
      { fechaPrestamo: '2026-11-25', fechaDevolucion: '2026-12-09', usuario: { id: 2, nombre: 'Pedro Soto' } }
    ]
  },
  { ...libroA, isbn: '978-0-00-000003-5', titulo: 'La casa de los espíritus', copiasPrestadas: 0, copiasDisponibles: 3, prestamosActivos: [] }
];

/** Respuesta falsa de fetch con JSON. */
export const respuestaJson = (cuerpo, ok = true, status = 200) =>
  Promise.resolve({ ok, status, json: () => Promise.resolve(cuerpo) });

/**
 * fetch falso que responde según la URL y, en GraphQL, según la consulta.
 * Se puede sobrescribir cualquier parte con "cambios".
 */
export function crearFetchFalso(cambios = {}) {
  const base = {
    usuarios: () => respuestaJson(usuariosApi),
    generos: () => respuestaJson({ data: { generos: ['Fantasía', 'Novela'] } }),
    totales: () =>
      respuestaJson({ data: { totales: { libros: 49, usuarios: 8, copiasPrestadas: 14, generos: 6 } } }),
    libros: () => respuestaJson({ data: { librosPorGenero: librosGraphQL } }),
    ...cambios
  };
  return jest.fn((url, opciones) => {
    if (url === '/api/usuarios') return base.usuarios();
    if (url === '/graphql') {
      const { query } = JSON.parse(opciones.body);
      if (query.includes('librosPorGenero')) return base.libros(JSON.parse(opciones.body));
      if (query.includes('totales')) return base.totales();
      return base.generos();
    }
    return respuestaJson({}, false, 404);
  });
}
