/** Mensaje de "cargando" con animación. */
export function Cargando({ texto = 'Cargando...' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-12 text-biblioteca-700">
      <span className="h-5 w-5 animate-spin rounded-full border-4 border-biblioteca-100 border-t-biblioteca-600" />
      <span>{texto}</span>
    </div>
  );
}

/** Mensaje de error con botón para reintentar. */
export function MensajeError({ mensaje, alReintentar }) {
  return (
    <div role="alert" className="mx-auto max-w-xl rounded-lg border border-red-200 bg-red-50 p-4 text-center">
      <p className="font-semibold text-red-800">No pudimos cargar la información</p>
      <p className="mt-1 text-sm text-red-700">{mensaje}</p>
      {alReintentar && (
        <button
          type="button"
          onClick={alReintentar}
          className="mt-3 rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}

/** Mensaje cuando no hay datos que mostrar. */
export function SinResultados({ texto }) {
  return <p className="py-10 text-center text-stone-500">{texto}</p>;
}
