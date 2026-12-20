import { fireEvent, screen, waitFor } from '@testing-library/react';
import App from '../App.jsx';
import { renderConApp } from './utilidades.jsx';
import { crearFetchFalso, respuestaJson } from './fixtures.js';

afterEach(() => {
  delete global.fetch;
});

describe('Navegación (React Router)', () => {
  test('la ruta / muestra el inicio con los totales', async () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/' });
    expect(screen.getByRole('heading', { name: /bienvenido/i })).toBeInTheDocument();
    expect(await screen.findByTestId('totales')).toHaveTextContent('49');
  });

  test('desde el inicio se puede ir a Usuarios y a Libros', async () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/' });
    fireEvent.click(screen.getAllByRole('link', { name: /usuarios y préstamos/i })[0]);
    expect(await screen.findByRole('heading', { name: /usuarios y libros prestados/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: /libros por género/i }));
    expect(await screen.findByRole('heading', { name: /libros por género literario/i })).toBeInTheDocument();
  });

  test('una ruta desconocida muestra "página no encontrada"', () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/no-existe' });
    expect(screen.getByRole('heading', { name: /página no encontrada/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al inicio/i })).toHaveAttribute('href', '/');
  });
});

describe('Página de usuarios (REST)', () => {
  test('muestra "cargando" y luego los usuarios con sus libros', async () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/usuarios' });
    expect(screen.getByRole('status')).toHaveTextContent(/cargando usuarios/i);
    expect(await screen.findAllByTestId('tarjeta-usuario')).toHaveLength(2);
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
  });

  test('el buscador filtra por nombre y avisa si no hay resultados', async () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/usuarios' });
    await screen.findAllByTestId('tarjeta-usuario');
    const caja = screen.getByLabelText(/buscar usuario/i);
    fireEvent.change(caja, { target: { value: 'pedro' } });
    expect(screen.getAllByTestId('tarjeta-usuario')).toHaveLength(1);
    fireEvent.change(caja, { target: { value: 'zzz' } });
    expect(screen.getByText(/ningún usuario coincide/i)).toBeInTheDocument();
  });

  test('si el servidor falla muestra el error y permite reintentar', async () => {
    let fallar = true;
    global.fetch = crearFetchFalso({
      usuarios: () => (fallar ? respuestaJson({}, false, 500) : respuestaJson([]))
    });
    renderConApp(<App />, { ruta: '/usuarios' });
    expect(await screen.findByRole('alert')).toHaveTextContent(/500/);
    fallar = false;
    fireEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
  });
});

describe('Página de libros (GraphQL)', () => {
  test('carga los géneros y los libros del primero', async () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/libros' });
    expect(await screen.findAllByTestId('tarjeta-libro')).toHaveLength(2);
    expect(screen.getByTestId('contador-libros')).toHaveTextContent('2 libro(s) en Fantasía');
    expect(screen.getByRole('button', { name: 'Fantasía' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('al cambiar de género pide los libros de ese género', async () => {
    global.fetch = crearFetchFalso();
    renderConApp(<App />, { ruta: '/libros' });
    await screen.findAllByTestId('tarjeta-libro');
    fireEvent.click(screen.getByRole('button', { name: 'Novela' }));
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true')
    );
    const cuerpos = global.fetch.mock.calls.map(([, o]) => (o ? JSON.parse(o.body) : null));
    expect(cuerpos.some((c) => c?.variables?.genero === 'Novela')).toBe(true);
  });

  test('avisa cuando un género no tiene libros', async () => {
    global.fetch = crearFetchFalso({
      libros: () => respuestaJson({ data: { librosPorGenero: [] } })
    });
    renderConApp(<App />, { ruta: '/libros' });
    expect(await screen.findByText(/no hay libros en este género/i)).toBeInTheDocument();
  });

  test('si falla muestra el error y reintenta', async () => {
    let fallar = true;
    global.fetch = crearFetchFalso({
      libros: () => (fallar ? respuestaJson({}, false, 500) : respuestaJson({ data: { librosPorGenero: [] } }))
    });
    renderConApp(<App />, { ruta: '/libros' });
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    fallar = false;
    fireEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByText(/no hay libros en este género/i)).toBeInTheDocument();
  });

  test('si no se pueden cargar los géneros, reintentar los vuelve a pedir', async () => {
    let fallar = true;
    global.fetch = crearFetchFalso({
      generos: () => (fallar ? respuestaJson({}, false, 500) : respuestaJson({ data: { generos: ['Novela'] } }))
    });
    renderConApp(<App />, { ruta: '/libros' });
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    fallar = false;
    fireEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByRole('button', { name: 'Novela' })).toBeInTheDocument();
  });
});
