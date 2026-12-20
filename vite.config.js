import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

// En modo "e2e" el código se instrumenta para medir la cobertura de las pruebas Cypress.
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    mode === 'e2e' &&
      istanbul({
        include: 'src/*',
        exclude: ['node_modules', 'cypress', 'src/__tests__'],
        extension: ['.js', '.jsx'],
        requireEnv: false,
        forceBuildInstrument: true
      })
  ].filter(Boolean),
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
      '/graphql': 'http://localhost:4000'
    }
  }
}));
