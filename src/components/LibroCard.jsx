import { useState } from 'react';
import { formatearFecha, textoCopias } from '../utils/formato.js';

/** Un libro con sus copias prestadas/disponibles y quién tiene las copias prestadas. */
export default function LibroCard({ libro }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200" data-testid="tarjeta-libro">
      <h3 className="text-lg font-semibold text-biblioteca-800">{libro.titulo}</h3>
      <p className="text-sm text-stone-600">{libro.autor}</p>
      <p className="text-xs text-stone-500">ISBN {libro.isbn}</p>

      <div className="mt-3 flex gap-2 text-sm">
        <span className="rounded-full bg-amber-100 px-3 py-1 font-medium text-amber-800">
          Prestadas: {libro.copiasPrestadas}
        </span>
        <span className="rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-800">
          Disponibles: {libro.copiasDisponibles}
        </span>
      </div>
      <p className="mt-1 text-xs text-stone-500">Total: {textoCopias(libro.copiasTotales)}</p>

      {libro.prestamosActivos.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            aria-expanded={abierto}
            onClick={() => setAbierto(!abierto)}
            className="text-sm font-medium text-biblioteca-700 underline hover:text-biblioteca-900"
          >
            {abierto ? 'Ocultar usuarios' : 'Ver usuarios con copias prestadas'}
          </button>
          {abierto && (
            <ul className="mt-2 space-y-1 text-sm text-stone-700">
              {libro.prestamosActivos.map((p) => (
                <li key={`${p.usuario.id}-${p.fechaPrestamo}`}>
                  {p.usuario.nombre} — devuelve el {formatearFecha(p.fechaDevolucion)}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}
