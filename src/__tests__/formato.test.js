import { formatearFecha, normalizar, textoCopias } from '../utils/formato.js';

describe('formato', () => {
  test('formatearFecha convierte AAAA-MM-DD en DD-MM-AAAA', () => {
    expect(formatearFecha('2026-12-04')).toBe('04-12-2026');
  });
  test('formatearFecha devuelve el texto si no es una fecha', () => {
    expect(formatearFecha('mañana')).toBe('mañana');
  });
  test('formatearFecha devuelve vacío si no es texto', () => {
    expect(formatearFecha(undefined)).toBe('');
  });
  test('textoCopias usa singular y plural', () => {
    expect(textoCopias(1)).toBe('1 copia');
    expect(textoCopias(3)).toBe('3 copias');
  });
  test('normalizar quita tildes y mayúsculas', () => {
    expect(normalizar('  María ')).toBe('maria');
    expect(normalizar(null)).toBe('');
  });
});
