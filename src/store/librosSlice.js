import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { obtenerGeneros, obtenerLibrosPorGenero, obtenerTotales } from '../api/graphql.js';

export const cargarGeneros = createAsyncThunk('libros/cargarGeneros', async () => obtenerGeneros());

export const cargarTotales = createAsyncThunk('libros/cargarTotales', async () => obtenerTotales());

/** Carga los libros de un género (máximo 10). Si ya están en memoria no se vuelve a pedir. */
export const cargarLibros = createAsyncThunk(
  'libros/cargarLibros',
  async (genero) => ({ genero, libros: await obtenerLibrosPorGenero(genero) }),
  { condition: (genero, { getState }) => !getState().libros.porGenero[genero] }
);

const librosSlice = createSlice({
  name: 'libros',
  initialState: {
    generos: [],
    generoActual: null,
    porGenero: {},
    totales: null,
    estado: 'inactivo',
    error: null
  },
  reducers: {
    seleccionarGenero(state, accion) {
      state.generoActual = accion.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.fulfilled, (state, accion) => {
        state.generos = accion.payload;
        if (!state.generoActual && accion.payload.length > 0) state.generoActual = accion.payload[0];
      })
      .addCase(cargarGeneros.rejected, (state, accion) => {
        state.estado = 'error';
        state.error = accion.error.message ?? 'Error desconocido';
      })
      .addCase(cargarTotales.fulfilled, (state, accion) => {
        state.totales = accion.payload;
      })
      .addCase(cargarLibros.pending, (state) => {
        state.estado = 'cargando';
        state.error = null;
      })
      .addCase(cargarLibros.fulfilled, (state, accion) => {
        state.estado = 'listo';
        state.porGenero[accion.payload.genero] = accion.payload.libros;
      })
      .addCase(cargarLibros.rejected, (state, accion) => {
        state.estado = 'error';
        state.error = accion.error.message ?? 'Error desconocido';
      });
  }
});

export const { seleccionarGenero } = librosSlice.actions;

const SIN_LIBROS = [];

/** Libros del género elegido (memoizado: no crea una lista nueva si nada cambió). */
export const seleccionarLibrosDelGenero = createSelector(
  [(estado) => estado.libros.porGenero, (estado) => estado.libros.generoActual],
  (porGenero, genero) => porGenero[genero] ?? SIN_LIBROS
);

export default librosSlice.reducer;
