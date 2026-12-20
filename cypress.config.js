import { defineConfig } from 'cypress';
import codeCoverageTask from '@cypress/code-coverage/task.js';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    video: false,
    setupNodeEvents(on, config) {
      // Recoge la cobertura de las pruebas end-to-end (la app se inicia en modo "e2e", ver package.json).
      codeCoverageTask(on, config);
      return config;
    }
  }
});
