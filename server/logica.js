import { libros, usuarios, prestamos } from './datos.js';

const buscarLibro = (isbn) => libros.find((l) => l.isbn === isbn);
const buscarUsuario = (id) => usuarios.find((u) => u.id === id);

/** Un préstamo con los datos completos del libro y del usuario. */
export function detallarPrestamo(p) {
  return {
    ...p,
    libro: buscarLibro(p.isbn),
    usuario: buscarUsuario(p.usuarioId)
  };
}

/** Usuarios con los libros que han solicitado (REST). */
export function listarUsuariosConPrestamos() {
  return usuarios.map((u) => ({
    ...u,
    prestamos: prestamos
      .filter((p) => p.usuarioId === u.id)
      .map((p) => ({
        libro: buscarLibro(p.isbn),
        fechaPrestamo: p.fechaPrestamo,
        fechaDevolucion: p.fechaDevolucion,
        devuelto: p.devuelto
      }))
  }));
}

export function obtenerUsuario(id) {
  return listarUsuariosConPrestamos().find((u) => u.id === id) ?? null;
}

export function listarGeneros() {
  return [...new Set(libros.map((l) => l.genero))].sort((a, b) => a.localeCompare(b, 'es'));
}

/** Libro con copias prestadas / disponibles y quiénes tienen copias hoy (GraphQL). */
export function resumenLibro(libro) {
  const activos = prestamos.filter((p) => p.isbn === libro.isbn && !p.devuelto);
  return {
    ...libro,
    copiasPrestadas: activos.length,
    copiasDisponibles: libro.copiasTotales - activos.length,
    prestamosActivos: activos.map(detallarPrestamo)
  };
}

/** Libros de un género, con un máximo (por defecto 10). */
export function librosPorGenero(genero, limite = 10) {
  const tope = Math.min(Math.max(Number(limite) || 10, 1), 10);
  return libros
    .filter((l) => l.genero === genero)
    .slice(0, tope)
    .map(resumenLibro);
}

export function totalesGenerales() {
  const activos = prestamos.filter((p) => !p.devuelto).length;
  return {
    libros: libros.length,
    usuarios: usuarios.length,
    copiasPrestadas: activos,
    generos: listarGeneros().length
  };
}
