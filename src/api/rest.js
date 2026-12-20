/** Cliente REST del backend mock (solo lectura). */

async function pedirJson(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió ${respuesta.status}`);
  }
  return respuesta.json();
}

/** GET /api/usuarios -> usuarios con los libros que han solicitado. */
export function obtenerUsuarios() {
  return pedirJson('/api/usuarios');
}
