import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cargarTotales } from '../store/librosSlice.js';
import TarjetaCifra from '../components/TarjetaCifra.jsx';

export default function Inicio() {
  const dispatch = useDispatch();
  const totales = useSelector((estado) => estado.libros.totales);

  useEffect(() => {
    dispatch(cargarTotales());
  }, [dispatch]);

  return (
    <section>
      <h1 className="text-3xl font-bold text-biblioteca-900">Bienvenido a Lecturas para Todos</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        Consulta qué usuarios tienen libros en préstamo y qué copias hay disponibles en cada género literario.
      </p>

      {totales && (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4" data-testid="totales">
          <TarjetaCifra titulo="Libros en catálogo" valor={totales.libros} />
          <TarjetaCifra titulo="Usuarios" valor={totales.usuarios} />
          <TarjetaCifra titulo="Copias prestadas" valor={totales.copiasPrestadas} />
          <TarjetaCifra titulo="Géneros" valor={totales.generos} />
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          to="/usuarios"
          className="rounded-xl bg-biblioteca-700 p-6 text-white shadow hover:bg-biblioteca-800"
        >
          <h2 className="text-xl font-semibold">Usuarios y préstamos</h2>
          <p className="mt-1 text-sm text-biblioteca-100">Datos obtenidos con REST</p>
        </Link>
        <Link to="/libros" className="rounded-xl bg-amber-500 p-6 text-biblioteca-900 shadow hover:bg-amber-400">
          <h2 className="text-xl font-semibold">Libros por género</h2>
          <p className="mt-1 text-sm">Datos obtenidos con GraphQL</p>
        </Link>
      </div>
    </section>
  );
}
