import { Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import Inicio from './pages/Inicio.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Libros from './pages/Libros.jsx';
import NoEncontrada from './pages/NoEncontrada.jsx';

/** Rutas de la aplicación (React Router). No hay login: se entra directo a la página principal. */
export default function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/libros" element={<Libros />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
    </div>
  );
}
