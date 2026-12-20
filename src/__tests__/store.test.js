import { crearStore } from '../store/index.js';
import {
  cambiarBusqueda,
  cargarUsuarios,
  seleccionarUsuariosFiltrados
} from '../store/usuariosSlice.js';
import {
  cargarGeneros,
  cargarLibros,
  cargarTotales,
  seleccionarGenero,
  seleccionarLibrosDelGenero
} from '../store/librosSlice.js';
import { crearFetchFalso, librosGraphQL, respuestaJson, usuariosApi } from './fixtures.js';

afterEach(() => {
  delete global.fetch;
});

describe('usuariosSlice', () => {
  test('carga los usuarios y pasa a "listo"', async () => {
    global.fetch = crearFetchFalso();
    const store = crearStore();
    const promesa = store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe('cargando');
    await promesa;
    expect(store.getState().usuarios.estado).toBe('listo');
    expect(store.getState().usuarios.items).toEqual(usuariosApi);
  });

  test('guarda el error si la carga falla', async () => {
    global.fetch = jest.fn(() => respuestaJson({}, false, 500));
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe('error');
    expect(store.getState().usuarios.error).toMatch('500');
  });

  test('filtra por nombre sin importar tildes ni mayúsculas', async () => {
    global.fetch = crearFetchFalso();
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    store.dispatch(cambiarBusqueda('MARIA'));
    expect(seleccionarUsuariosFiltrados(store.getState())).toHaveLength(1);
    store.dispatch(cambiarBusqueda('zzz'));
    expect(seleccionarUsuariosFiltrados(store.getState())).toHaveLength(0);
    store.dispatch(cambiarBusqueda(''));
    expect(seleccionarUsuariosFiltrados(store.getState())).toHaveLength(2);
  });
});

describe('librosSlice', () => {
  test('carga los géneros y elige el primero', async () => {
    global.fetch = crearFetchFalso();
    const store = crearStore();
    await store.dispatch(cargarGeneros());
    expect(store.getState().libros.generos).toEqual(['Fantasía', 'Novela']);
    expect(store.getState().libros.generoActual).toBe('Fantasía');
  });

  test('no cambia el género elegido si ya había uno', async () => {
    global.fetch = crearFetchFalso();
    const store = crearStore();
    store.dispatch(seleccionarGenero('Novela'));
    await store.dispatch(cargarGeneros());
    expect(store.getState().libros.generoActual).toBe('Novela');
  });

  test('carga libros de un género y no los vuelve a pedir', async () => {
    global.fetch = crearFetchFalso();
    const store = crearStore();
    store.dispatch(seleccionarGenero('Novela'));
    await store.dispatch(cargarLibros('Novela'));
    expect(seleccionarLibrosDelGenero(store.getState())).toEqual(librosGraphQL);
    const llamadas = global.fetch.mock.calls.length;
    await store.dispatch(cargarLibros('Novela'));
    expect(global.fetch.mock.calls.length).toBe(llamadas);
  });

  test('carga los totales', async () => {
    global.fetch = crearFetchFalso();
    const store = crearStore();
    await store.dispatch(cargarTotales());
    expect(store.getState().libros.totales.usuarios).toBe(8);
  });

  test('guarda el error si falla la carga de libros o de géneros', async () => {
    global.fetch = jest.fn(() => respuestaJson({}, false, 500));
    const store = crearStore();
    await store.dispatch(cargarLibros('Novela'));
    expect(store.getState().libros.estado).toBe('error');
    await store.dispatch(cargarGeneros());
    expect(store.getState().libros.error).toMatch('500');
  });

  test('sin género elegido la lista de libros está vacía', () => {
    expect(seleccionarLibrosDelGenero(crearStore().getState())).toEqual([]);
  });
});
