import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-3xl font-bold text-biblioteca-900">Página no encontrada</h1>
      <p className="mt-2 text-stone-600">La dirección que buscas no existe.</p>
      <Link to="/" className="mt-4 inline-block rounded-md bg-biblioteca-700 px-4 py-2 text-white hover:bg-biblioteca-800">
        Volver al inicio
      </Link>
    </section>
  );
}
