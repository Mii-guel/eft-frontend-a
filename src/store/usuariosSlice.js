import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { obtenerUsuarios } from '../api/rest.js';
import { normalizar } from '../utils/formato.js';

/** Carga los usuarios con sus préstamos desde el backend (REST). */
export const cargarUsuarios = createAsyncThunk('usuarios/cargar', async () => obtenerUsuarios());

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: { items: [], estado: 'inactivo', error: null, busqueda: '' },
  reducers: {
    cambiarBusqueda(state, accion) {
      state.busqueda = accion.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuarios.pending, (state) => {
        state.estado = 'cargando';
        state.error = null;
      })
      .addCase(cargarUsuarios.fulfilled, (state, accion) => {
        state.estado = 'listo';
        state.items = accion.payload;
      })
      .addCase(cargarUsuarios.rejected, (state, accion) => {
        state.estado = 'error';
        state.error = accion.error.message ?? 'Error desconocido';
      });
  }
});

export const { cambiarBusqueda } = usuariosSlice.actions;

/** Usuarios cuyo nombre contiene el texto buscado. */
export const seleccionarUsuariosFiltrados = createSelector(
  [(estado) => estado.usuarios.items, (estado) => estado.usuarios.busqueda],
  (items, busqueda) => {
    const buscado = normalizar(busqueda);
    if (!buscado) return items;
    return items.filter((u) => normalizar(u.nombre).includes(buscado));
  }
);

export default usuariosSlice.reducer;
