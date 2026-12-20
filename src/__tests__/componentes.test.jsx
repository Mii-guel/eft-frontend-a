import { fireEvent, render, screen } from '@testing-library/react';
import UsuarioCard from '../components/UsuarioCard.jsx';
import LibroCard from '../components/LibroCard.jsx';
import FiltroGeneros from '../components/FiltroGeneros.jsx';
import TarjetaCifra from '../components/TarjetaCifra.jsx';
import Logo from '../components/Logo.jsx';
import { Cargando, MensajeError, SinResultados } from '../components/Estados.jsx';
import NavBar from '../components/NavBar.jsx';
import { renderConApp } from './utilidades.jsx';
import { librosGraphQL, usuariosApi } from './fixtures.js';

describe('UsuarioCard', () => {
  test('muestra los libros prestados con autor, ISBN y fechas', () => {
    render(<UsuarioCard usuario={usuariosApi[0]} />);
    expect(screen.getByText('María González')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText(/ISBN 978-0-00-000002-8/)).toBeInTheDocument();
    expect(screen.getByText(/Préstamo: 20-11-2026 · Devolución: 04-12-2026/)).toBeInTheDocument();
    expect(screen.getByText('Prestado')).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });

  test('avisa cuando el usuario no tiene préstamos', () => {
    render(<UsuarioCard usuario={usuariosApi[1]} />);
    expect(screen.getByText(/no tiene préstamos/i)).toBeInTheDocument();
  });
});

describe('LibroCard', () => {
  test('muestra copias prestadas y disponibles', () => {
    render(<LibroCard libro={librosGraphQL[0]} />);
    expect(screen.getByText('Prestadas: 2')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 3')).toBeInTheDocument();
    expect(screen.getByText('Total: 5 copias')).toBeInTheDocument();
  });

  test('despliega y oculta los usuarios con copias prestadas', () => {
    render(<LibroCard libro={librosGraphQL[0]} />);
    expect(screen.queryByText(/devuelve el/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ver usuarios/i }));
    expect(screen.getByText(/María González — devuelve el 04-12-2026/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ocultar usuarios/i }));
    expect(screen.queryByText(/devuelve el/)).not.toBeInTheDocument();
  });

  test('no ofrece el botón si no hay copias prestadas', () => {
    render(<LibroCard libro={librosGraphQL[1]} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('FiltroGeneros', () => {
  test('marca el género elegido y avisa al hacer clic', () => {
    const alElegir = jest.fn();
    render(<FiltroGeneros generos={['Novela', 'Fantasía']} seleccionado="Novela" alElegir={alElegir} />);
    expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Fantasía' }));
    expect(alElegir).toHaveBeenCalledWith('Fantasía');
  });
});

describe('componentes simples', () => {
  test('TarjetaCifra, Logo y SinResultados', () => {
    render(
      <>
        <TarjetaCifra titulo="Usuarios" valor={8} />
        <Logo />
        <SinResultados texto="Nada por aquí" />
      </>
    );
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /logo/i })).toBeInTheDocument();
    expect(screen.getByText('Nada por aquí')).toBeInTheDocument();
  });

  test('Cargando muestra el texto', () => {
    render(<Cargando texto="Un momento" />);
    expect(screen.getByRole('status')).toHaveTextContent('Un momento');
  });

  test('MensajeError permite reintentar', () => {
    const alReintentar = jest.fn();
    render(<MensajeError mensaje="Falló" alReintentar={alReintentar} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Falló');
    fireEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(alReintentar).toHaveBeenCalled();
  });

  test('MensajeError sin función no muestra el botón', () => {
    render(<MensajeError mensaje="Falló" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('NavBar tiene los tres enlaces', () => {
    renderConApp(<NavBar />);
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /usuarios y préstamos/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /libros por género/i })).toBeInTheDocument();
  });
});
