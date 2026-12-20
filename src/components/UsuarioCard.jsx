import { formatearFecha } from '../utils/formato.js';

/** Un usuario con la lista de libros que ha solicitado en préstamo. */
export default function UsuarioCard({ usuario }) {
  return (
    <article
      className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200"
      data-testid="tarjeta-usuario"
    >
      <h3 className="text-lg font-semibold text-biblioteca-800">{usuario.nombre}</h3>
      <p className="text-sm text-stone-500">{usuario.correo}</p>

      {usuario.prestamos.length === 0 ? (
        <p className="mt-3 text-sm text-stone-500">Este usuario no tiene préstamos.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {usuario.prestamos.map((p) => (
            <li key={`${p.libro.isbn}-${p.fechaPrestamo}`} className="rounded-lg bg-stone-50 p-3 text-sm">
              <p className="font-medium text-stone-800">{p.libro.titulo}</p>
              <p className="text-stone-600">
                {p.libro.autor} · ISBN {p.libro.isbn}
              </p>
              <p className="mt-1 text-stone-600">
                Préstamo: {formatearFecha(p.fechaPrestamo)} · Devolución: {formatearFecha(p.fechaDevolucion)}
              </p>
              <span
                className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                  p.devuelto ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {p.devuelto ? 'Devuelto' : 'Prestado'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
