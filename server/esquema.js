import { buildSchema } from 'graphql';
import { librosPorGenero, listarGeneros, resumenLibro, totalesGenerales } from './logica.js';
import { libros } from './datos.js';

export const esquema = buildSchema(`
  type Usuario { id: Int!  nombre: String!  correo: String! }

  type Prestamo {
    usuario: Usuario!
    fechaPrestamo: String!
    fechaDevolucion: String!
  }

  type Libro {
    isbn: String!
    titulo: String!
    autor: String!
    genero: String!
    copiasTotales: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    prestamosActivos: [Prestamo!]!
  }

  type Totales { libros: Int!  usuarios: Int!  copiasPrestadas: Int!  generos: Int! }

  type Query {
    generos: [String!]!
    librosPorGenero(genero: String!, limite: Int = 10): [Libro!]!
    libro(isbn: String!): Libro
    totales: Totales!
  }
`);

export const raiz = {
  generos: () => listarGeneros(),
  librosPorGenero: ({ genero, limite }) => librosPorGenero(genero, limite),
  libro: ({ isbn }) => {
    const encontrado = libros.find((l) => l.isbn === isbn);
    return encontrado ? resumenLibro(encontrado) : null;
  },
  totales: () => totalesGenerales()
};
