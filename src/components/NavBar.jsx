import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';

const enlaces = [
  { to: '/', texto: 'Inicio', fin: true },
  { to: '/usuarios', texto: 'Usuarios y préstamos' },
  { to: '/libros', texto: 'Libros por género' }
];

const clase = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-amber-400 text-biblioteca-900' : 'text-biblioteca-100 hover:bg-biblioteca-700'
  }`;

export default function NavBar() {
  return (
    <header className="bg-biblioteca-900 shadow">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-bold text-white">Lecturas para Todos</span>
        </div>
        <nav aria-label="Navegación principal" className="flex flex-wrap gap-2">
          {enlaces.map((e) => (
            <NavLink key={e.to} to={e.to} end={e.fin} className={clase}>
              {e.texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
