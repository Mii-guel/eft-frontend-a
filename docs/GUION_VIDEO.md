# Guion del video (Kaltura) – máximo 10 minutos

Pide la pauta: mostrar **en tiempo real** todas las funcionalidades, la **comunicación frontend ↔ backend**, **explicar el código** y las funciones de cada componente, y **ejecutar las pruebas**.

**Antes de grabar:** terminal en la carpeta del proyecto, `npm run dev` corriendo, navegador en `http://localhost:5173`, VS Code con el proyecto abierto. Cierra pestañas y notificaciones.

| Tiempo | Qué mostrar | Qué decir |
|---|---|---|
| 0:00–0:40 | Página de inicio de la app + estructura de carpetas en VS Code | "Soy [nombre]. Presento 'Lecturas para Todos', un sistema para consultar préstamos y libros de una biblioteca. Usa React, Redux, React Router y Tailwind, con un backend mock que expone REST y GraphQL, y pruebas con Jest y Cypress." |
| 0:40–1:30 | Navegar por el menú: Inicio → Usuarios → Libros; abrir una URL inexistente | "No hay login: se entra directo. React Router define las rutas en App.jsx, incluida una página 404." (mostrar `App.jsx`) |
| 1:30–3:30 | **Usuarios (REST)**: lista con libros, autor, ISBN, fechas y estado; buscar "maria"; mostrar la pestaña Network del navegador con `GET /api/usuarios` | "Esta pantalla consume REST. El thunk `cargarUsuarios` en `usuariosSlice.js` llama a `api/rest.js`, el resultado queda en Redux y el selector filtra por nombre sin importar tildes." (mostrar `usuariosSlice.js`, `UsuarioCard.jsx`, `server/app.js`) |
| 3:30–5:30 | **Libros (GraphQL)**: elegir géneros; en Novela mostrar que hay solo 10 (la base tiene 12); copias prestadas/disponibles; "Ver usuarios con copias prestadas"; Network con `POST /graphql` | "Aquí uso GraphQL: la consulta `librosPorGenero` pide solo los campos necesarios. El servidor limita a 10 libros por género. Los libros ya cargados quedan en caché en Redux y no se vuelven a pedir." (mostrar `api/graphql.js`, `librosSlice.js`, `server/esquema.js`, `LibroCard.jsx`) |
| 5:30–6:15 | Responsividad: reducir el ancho de la ventana (o modo móvil de DevTools) | "Tailwind CSS hace que las tarjetas pasen de 3 columnas a 1 según el ancho." |
| 6:15–6:45 | Manejo de errores: detener el backend (Ctrl+C en `npm run mock`) y recargar; mostrar mensaje y botón Reintentar; volver a iniciar el backend y reintentar | "Si el servidor falla la app muestra un mensaje y permite reintentar." |
| 6:45–8:00 | **Pruebas unitarias**: en la terminal `npm run test:cov` | "Con Jest y React Testing Library tengo 42 pruebas de utilidades, clientes REST y GraphQL, Redux, componentes y páginas. La cobertura es sobre 95 %, y la configuración falla si baja de 70 %." |
| 8:00–9:30 | **Pruebas end-to-end**: `npm run e2e` (o `npm run cy:open`) mostrando Cypress navegando solo; luego `npm run cov:e2e` | "Cypress recorre la app real contra el backend mock: navegación, búsqueda, filtro por género, máximo de 10 libros y errores del servidor. La cobertura end-to-end supera el 50 %." |
| 9:30–10:00 | Repositorio de GitHub abierto en el navegador (README visible) | "El proyecto está publicado en GitHub con instrucciones. Gracias." |

Consejos: ensaya una vez; si Cypress tarda, grábalo y acelera esa parte al editar; mantente bajo 10 minutos.
