import { crearApp } from './app.js';

const puerto = process.env.PORT || 4000;
const demora = Number(process.env.DEMORA_MS ?? 400);

crearApp({ demoraMs: demora }).listen(puerto, () => {
  console.log(`Backend mock listo: REST http://localhost:${puerto}/api  |  GraphQL http://localhost:${puerto}/graphql`);
});
