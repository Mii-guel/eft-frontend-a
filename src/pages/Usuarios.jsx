import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cambiarBusqueda, cargarUsuarios, seleccionarUsuariosFiltrados } from '../store/usuariosSlice.js';
import UsuarioCard from '../components/UsuarioCard.jsx';
import { Cargando, MensajeError, SinResultados } from '../components/Estados.jsx';

export default function Usuarios() {
  const dispatch = useDispatch();
  const { estado, error, busqueda } = useSelector((s) => s.usuarios);
  const usuarios = useSelector(seleccionarUsuariosFiltrados);

  useEffect(() => {
    dispatch(cargarUsuarios());
  }, [dispatch]);

  return (
    <section>
      <h1 className="text-2xl font-bold text-biblioteca-900">Usuarios y libros prestados</h1>

      <div className="mt-4 max-w-md">
        <label htmlFor="buscar-usuario" className="block text-sm font-medium text-stone-700">
          Buscar usuario por nombre
        </label>
        <input
          id="buscar-usuario"
          type="search"
          value={busqueda}
          onChange={(e) => dispatch(cambiarBusqueda(e.target.value))}
          placeholder="Ej: María"
          className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 focus:border-biblioteca-600 focus:outline-none focus:ring-2 focus:ring-biblioteca-600/30"
        />
      </div>

      <div className="mt-6">
        {estado === 'cargando' && <Cargando texto="Cargando usuarios..." />}
        {estado === 'error' && <MensajeError mensaje={error} alReintentar={() => dispatch(cargarUsuarios())} />}
        {estado === 'listo' && usuarios.length === 0 && (
          <SinResultados texto="Ningún usuario coincide con la búsqueda." />
        )}
        {estado === 'listo' && usuarios.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {usuarios.map((u) => (
              <UsuarioCard key={u.id} usuario={u} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
