/** Convierte "2026-12-04" en "04-12-2026". Si el texto no es una fecha válida lo devuelve igual. */
export function formatearFecha(texto) {
  if (typeof texto !== 'string') return '';
  const partes = texto.split('-');
  if (partes.length !== 3) return texto;
  const [anio, mes, dia] = partes;
  return `${dia}-${mes}-${anio}`;
}

/** "1 copia" / "3 copias" */
export function textoCopias(cantidad) {
  return `${cantidad} ${cantidad === 1 ? 'copia' : 'copias'}`;
}

/** Texto en minúsculas y sin tildes, para buscar sin importar acentos. */
export function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
