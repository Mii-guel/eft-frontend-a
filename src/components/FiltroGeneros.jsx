/** Botones para elegir el género literario. */
export default function FiltroGeneros({ generos, seleccionado, alElegir }) {
  return (
    <div role="group" aria-label="Filtrar por género" className="flex flex-wrap gap-2">
      {generos.map((g) => (
        <button
          key={g}
          type="button"
          aria-pressed={g === seleccionado}
          onClick={() => alElegir(g)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            g === seleccionado
              ? 'bg-biblioteca-700 text-white'
              : 'bg-white text-biblioteca-800 ring-1 ring-stone-300 hover:bg-biblioteca-50'
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
