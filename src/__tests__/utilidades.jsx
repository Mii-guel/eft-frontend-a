import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { crearStore } from '../store/index.js';

/** Dibuja un componente con Redux y Router, como en la app real. */
export function renderConApp(ui, { ruta = '/', estado } = {}) {
  const store = crearStore(estado);
  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[ruta]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>{ui}</MemoryRouter>
    </Provider>
  );
  return { store, ...resultado };
}
