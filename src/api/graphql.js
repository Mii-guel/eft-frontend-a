/** Cliente GraphQL del backend mock: POST /graphql con { query, variables }. */

export async function consultarGraphQL(query, variables = {}) {
  const respuesta = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables })
  });
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió ${respuesta.status}`);
  }
  const cuerpo = await respuesta.json();
  if (cuerpo.errors?.length) {
    throw new Error(cuerpo.errors[0].message);
  }
  return cuerpo.data;
}

export const QUERY_GENEROS = `query { generos }`;

export const QUERY_TOTALES = `query { totales { libros usuarios copiasPrestadas generos } }`;

export const QUERY_LIBROS_POR_GENERO = `
  query LibrosPorGenero($genero: String!) {
    librosPorGenero(genero: $genero, limite: 10) {
      isbn
      titulo
      autor
      genero
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestamosActivos {
        fechaPrestamo
        fechaDevolucion
        usuario { id nombre }
      }
    }
  }
`;

export const obtenerGeneros = () => consultarGraphQL(QUERY_GENEROS).then((d) => d.generos);
export const obtenerTotales = () => consultarGraphQL(QUERY_TOTALES).then((d) => d.totales);
export const obtenerLibrosPorGenero = (genero) =>
  consultarGraphQL(QUERY_LIBROS_POR_GENERO, { genero }).then((d) => d.librosPorGenero);
