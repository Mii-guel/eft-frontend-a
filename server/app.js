import express from 'express';
import cors from 'cors';
import { createHandler } from 'graphql-http/lib/use/express';
import { esquema, raiz } from './esquema.js';
import { listarUsuariosConPrestamos, obtenerUsuario, listarGeneros } from './logica.js';

/** Backend MOCK: REST en /api y GraphQL en /graphql (datos en memoria, solo lectura). */
export function crearApp({ demoraMs = 0 } = {}) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Simula la latencia de una red real (útil para ver los "Cargando...").
  app.use((req, res, next) => (demoraMs > 0 ? setTimeout(next, demoraMs) : next()));

  app.get('/api/salud', (req, res) => res.json({ estado: 'ok' }));
  app.get('/api/usuarios', (req, res) => res.json(listarUsuariosConPrestamos()));
  app.get('/api/usuarios/:id', (req, res) => {
    const usuario = obtenerUsuario(Number(req.params.id));
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    return res.json(usuario);
  });
  app.get('/api/generos', (req, res) => res.json(listarGeneros()));

  app.all('/graphql', createHandler({ schema: esquema, rootValue: raiz }));

  return app;
}
