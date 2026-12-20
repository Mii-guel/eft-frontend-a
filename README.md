# Lecturas para Todos – Evaluación Final Transversal (PFY2202 Desarrollo Frontend II)

Aplicación web para la biblioteca **"Lecturas para Todos"**: permite **ver qué usuarios tienen libros en préstamo** y **filtrar los libros por género literario** (máx. 10 por género), con las copias prestadas y disponibles y los usuarios que tienen copias.

* **Frontend:** React 18 + Vite, React Router, React Redux (Redux Toolkit), Tailwind CSS.
* **Backend mock:** Node + Express, datos en memoria. Expone **REST** (`/api`) y **GraphQL** (`/graphql`).
* **Pruebas:** Jest + React Testing Library (unitarias) y Cypress (end-to-end), con cobertura.
* Sin login y solo lectura (sin crear, modificar ni eliminar), según el alcance del caso.

## Cómo ejecutarla
Requiere [Node.js 20 o superior](https://nodejs.org/).

```bash
npm install          # instala todo (también descarga el programa de Cypress)
npm run dev          # inicia el backend mock (puerto 4000) y la web (http://localhost:5173)
```
Abre <http://localhost:5173>. Para ver solo el backend: `npm run mock`.

## Comunicación frontend ↔ backend
| Pantalla | Tecnología | Petición |
|---|---|---|
| Usuarios y préstamos | **REST** | `GET /api/usuarios` (usuarios con sus libros: título, autor, ISBN, fecha de préstamo y de devolución) |
| Libros por género | **GraphQL** | `generos`, `librosPorGenero(genero, limite)` (máx. 10), con copias prestadas/disponibles y usuarios con copias prestadas |
| Inicio (totales) | **GraphQL** | `totales` |

Otros endpoints de apoyo: `GET /api/usuarios/:id`, `GET /api/generos`, `GET /api/salud`. El GraphQL se puede probar con cualquier cliente en `http://localhost:4000/graphql` (por ejemplo con `curl`):
```bash
curl -s localhost:4000/graphql -H 'content-type: application/json' \
  -d '{"query":"{ librosPorGenero(genero:\"Novela\"){ titulo copiasPrestadas copiasDisponibles } }"}'
```

## Estructura del proyecto
```
server/            Backend mock (datos.js, logica.js, esquema.js GraphQL, app.js REST+GraphQL, index.js)
src/
  api/             Clientes REST (rest.js) y GraphQL (graphql.js)
  store/           Redux: usuariosSlice, librosSlice, index (crearStore)
  components/      NavBar, Logo, UsuarioCard, LibroCard, FiltroGeneros, Estados, TarjetaCifra
  pages/           Inicio, Usuarios, Libros, NoEncontrada
  utils/           formato.js (fechas, texto)
  __tests__/       Pruebas unitarias (Jest + React Testing Library)
cypress/e2e/       Pruebas end-to-end (Cypress)
docs/              Capturas de pantalla, guion del video
```

### Criterios de la pauta → dónde se cumple
| Criterio | Dónde |
|---|---|
| React Router + React Redux | `src/App.jsx` (rutas `/`, `/usuarios`, `/libros`, `*`), `src/store/*` (estado global, thunks asíncronos, selectores memoizados) |
| Framework CSS responsivo | Tailwind CSS en todos los componentes (`grid`, `sm:`, `md:`, `lg:`), probado en escritorio y celular |
| Backend mock con REST y GraphQL | `server/` |
| Pruebas unitarias > 70 % | `npm run test:cov` → 42 pruebas, ~100 % de líneas |
| Pruebas end-to-end > 50 % | `npm run e2e` (Cypress) → ver abajo |
| Componente frontend con los requerimientos | usuarios + libros prestados con fechas; filtro por género; máx. 10 libros; copias prestadas/disponibles; usuarios con copias |

## Pruebas
### Unitarias (Jest + React Testing Library)
```bash
npm test              # ejecuta las pruebas
npm run test:cov      # con informe de cobertura (carpeta coverage/unit)
```
Resultado: **5 suites, 42 pruebas, cobertura 100 % de sentencias, funciones y líneas y ~95 % de ramas.** La configuración exige un mínimo de 70 %; si baja de eso, el comando falla.

### End-to-end (Cypress)
```bash
npm run e2e           # levanta backend + web instrumentada, corre Cypress y mide la cobertura
npm run cov:e2e       # muestra el informe de cobertura (carpeta coverage/e2e)
npm run cy:open       # (opcional) abre Cypress en modo visual
```
Los 3 archivos de `cypress/e2e/` (inicio, usuarios, libros) recorren la navegación, la búsqueda de usuarios, el filtro por género, el máximo de 10 libros, el detalle de copias/usuarios y los errores del servidor con reintento. La cobertura se mide con `@cypress/code-coverage` sobre el código instrumentado con `vite-plugin-istanbul`.

## Diseño
Logo, nombre, colores (verde biblioteca y ámbar) y textos definidos por el autor del proyecto. Interfaz adaptable a celular, tablet y escritorio.
