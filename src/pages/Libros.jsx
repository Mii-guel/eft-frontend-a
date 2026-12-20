import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  cargarGeneros,
  cargarLibros,
  seleccionarGenero,
  seleccionarLibrosDelGenero
} from '../store/librosSlice.js';
import FiltroGeneros from '../components/FiltroGeneros.jsx';
import LibroCard from '../components/LibroCard.jsx';
import { Cargando, MensajeError, SinResultados } from '../components/Estados.jsx';

export default function Libros() {
  const dispatch = useDispatch();
  const { generos, generoActual, estado, error } = useSelector((s) => s.libros);
  const libros = useSelector(seleccionarLibrosDelGenero);

  useEffect(() => {
    dispatch(cargarGeneros());
  }, [dispatch]);

  useEffect(() => {
    if (generoActual) dispatch(cargarLibros(generoActual));
  }, [dispatch, generoActual]);

  const reintentar = () => {
    if (generos.length === 0) dispatch(cargarGeneros());
    else dispatch(cargarLibros(generoActual));
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-biblioteca-900">Libros por género literario</h1>
      <p className="mt-1 text-sm text-stone-600">Se muestran hasta 10 libros por género.</p>

      <div className="mt-4">
        <FiltroGeneros
          generos={generos}
          seleccionado={generoActual}
          alElegir={(g) => dispatch(seleccionarGenero(g))}
        />
      </div>

      <div className="mt-6">
        {estado === 'cargando' && libros.length === 0 && <Cargando texto="Cargando libros..." />}
        {estado === 'error' && <MensajeError mensaje={error} alReintentar={reintentar} />}
        {estado === 'listo' && libros.length === 0 && <SinResultados texto="No hay libros en este género." />}
        {libros.length > 0 && (
          <>
            <p className="mb-3 text-sm text-stone-600" data-testid="contador-libros">
              {libros.length} libro(s) en {generoActual}
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {libros.map((l) => (
                <LibroCard key={l.isbn} libro={l} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
