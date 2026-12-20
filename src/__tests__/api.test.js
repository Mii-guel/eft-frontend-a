import { obtenerUsuarios } from '../api/rest.js';
import {
  consultarGraphQL,
  obtenerGeneros,
  obtenerLibrosPorGenero,
  obtenerTotales
} from '../api/graphql.js';
import { crearFetchFalso, librosGraphQL, respuestaJson, usuariosApi } from './fixtures.js';

afterEach(() => {
  delete global.fetch;
});

describe('cliente REST', () => {
  test('obtenerUsuarios devuelve la lista', async () => {
    global.fetch = crearFetchFalso();
    await expect(obtenerUsuarios()).resolves.toEqual(usuariosApi);
    expect(global.fetch).toHaveBeenCalledWith('/api/usuarios');
  });

  test('lanza un error si el servidor responde mal', async () => {
    global.fetch = jest.fn(() => respuestaJson({}, false, 500));
    await expect(obtenerUsuarios()).rejects.toThrow('500');
  });
});

describe('cliente GraphQL', () => {
  test('obtenerGeneros y obtenerTotales leen los datos', async () => {
    global.fetch = crearFetchFalso();
    await expect(obtenerGeneros()).resolves.toEqual(['Fantasía', 'Novela']);
    await expect(obtenerTotales()).resolves.toMatchObject({ libros: 49 });
  });

  test('obtenerLibrosPorGenero envía el género como variable', async () => {
    global.fetch = crearFetchFalso();
    await expect(obtenerLibrosPorGenero('Novela')).resolves.toEqual(librosGraphQL);
    const cuerpo = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(cuerpo.variables).toEqual({ genero: 'Novela' });
  });

  test('lanza el mensaje de error que entrega GraphQL', async () => {
    global.fetch = jest.fn(() => respuestaJson({ errors: [{ message: 'Consulta inválida' }] }));
    await expect(consultarGraphQL('query { x }')).rejects.toThrow('Consulta inválida');
  });

  test('lanza un error si el servidor responde mal', async () => {
    global.fetch = jest.fn(() => respuestaJson({}, false, 503));
    await expect(consultarGraphQL('query { x }')).rejects.toThrow('503');
  });
});
