import { configureStore } from '@reduxjs/toolkit';
import usuariosReducer from './usuariosSlice.js';
import librosReducer from './librosSlice.js';

/** Crea el store de Redux (una función para poder crear uno limpio en cada prueba). */
export function crearStore(estadoInicial) {
  return configureStore({
    reducer: { usuarios: usuariosReducer, libros: librosReducer },
    preloadedState: estadoInicial
  });
}
