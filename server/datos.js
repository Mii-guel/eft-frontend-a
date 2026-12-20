// Datos de ejemplo del backend mock (biblioteca "Lecturas para Todos").
// Nada de esto es real: son datos ficticios para la evaluación.

const L = (isbn, titulo, autor, genero, copiasTotales) => ({ isbn, titulo, autor, genero, copiasTotales });

export const libros = [
  // Novela (12: el listado debe mostrar solo 10)
  L('978-0-00-000001-1', 'Don Quijote de la Mancha', 'Miguel de Cervantes', 'Novela', 4),
  L('978-0-00-000002-8', 'Cien años de soledad', 'Gabriel García Márquez', 'Novela', 5),
  L('978-0-00-000003-5', 'La casa de los espíritus', 'Isabel Allende', 'Novela', 3),
  L('978-0-00-000004-2', 'Pedro Páramo', 'Juan Rulfo', 'Novela', 2),
  L('978-0-00-000005-9', 'Rayuela', 'Julio Cortázar', 'Novela', 3),
  L('978-0-00-000006-6', 'La sombra del viento', 'Carlos Ruiz Zafón', 'Novela', 4),
  L('978-0-00-000007-3', 'Crónica de una muerte anunciada', 'Gabriel García Márquez', 'Novela', 2),
  L('978-0-00-000008-0', 'El túnel', 'Ernesto Sabato', 'Novela', 2),
  L('978-0-00-000009-7', 'Ficciones', 'Jorge Luis Borges', 'Novela', 3),
  L('978-0-00-000010-3', 'La ciudad y los perros', 'Mario Vargas Llosa', 'Novela', 2),
  L('978-0-00-000011-0', 'Los detectives salvajes', 'Roberto Bolaño', 'Novela', 3),
  L('978-0-00-000012-7', 'Paula', 'Isabel Allende', 'Novela', 2),
  // Ciencia ficción (11)
  L('978-0-00-000013-4', 'Fundación', 'Isaac Asimov', 'Ciencia ficción', 3),
  L('978-0-00-000014-1', 'Dune', 'Frank Herbert', 'Ciencia ficción', 4),
  L('978-0-00-000015-8', 'Neuromante', 'William Gibson', 'Ciencia ficción', 2),
  L('978-0-00-000016-5', 'Yo, robot', 'Isaac Asimov', 'Ciencia ficción', 3),
  L('978-0-00-000017-2', 'Fahrenheit 451', 'Ray Bradbury', 'Ciencia ficción', 4),
  L('978-0-00-000018-9', 'Crónicas marcianas', 'Ray Bradbury', 'Ciencia ficción', 2),
  L('978-0-00-000019-6', '1984', 'George Orwell', 'Ciencia ficción', 5),
  L('978-0-00-000020-2', 'Un mundo feliz', 'Aldous Huxley', 'Ciencia ficción', 3),
  L('978-0-00-000021-9', 'La guerra de los mundos', 'H. G. Wells', 'Ciencia ficción', 2),
  L('978-0-00-000022-6', 'Solaris', 'Stanisław Lem', 'Ciencia ficción', 2),
  L('978-0-00-000023-3', 'Los despojados', 'Ursula K. Le Guin', 'Ciencia ficción', 2),
  // Fantasía (8)
  L('978-0-00-000024-0', 'El hobbit', 'J. R. R. Tolkien', 'Fantasía', 5),
  L('978-0-00-000025-7', 'El señor de los anillos', 'J. R. R. Tolkien', 'Fantasía', 4),
  L('978-0-00-000026-4', 'Un mago de Terramar', 'Ursula K. Le Guin', 'Fantasía', 2),
  L('978-0-00-000027-1', 'El nombre del viento', 'Patrick Rothfuss', 'Fantasía', 3),
  L('978-0-00-000028-8', 'Las crónicas de Narnia', 'C. S. Lewis', 'Fantasía', 3),
  L('978-0-00-000029-5', 'Mistborn: el imperio final', 'Brandon Sanderson', 'Fantasía', 2),
  L('978-0-00-000030-1', 'Momo', 'Michael Ende', 'Fantasía', 3),
  L('978-0-00-000031-8', 'La historia interminable', 'Michael Ende', 'Fantasía', 2),
  // Misterio (7)
  L('978-0-00-000032-5', 'Asesinato en el Orient Express', 'Agatha Christie', 'Misterio', 3),
  L('978-0-00-000033-2', 'Diez negritos', 'Agatha Christie', 'Misterio', 3),
  L('978-0-00-000034-9', 'El sabueso de los Baskerville', 'Arthur Conan Doyle', 'Misterio', 2),
  L('978-0-00-000035-6', 'Estudio en escarlata', 'Arthur Conan Doyle', 'Misterio', 2),
  L('978-0-00-000036-3', 'El halcón maltés', 'Dashiell Hammett', 'Misterio', 2),
  L('978-0-00-000037-0', 'El nombre de la rosa', 'Umberto Eco', 'Misterio', 3),
  L('978-0-00-000038-7', 'Los crímenes de la calle Morgue', 'Edgar Allan Poe', 'Misterio', 1),
  // Historia (6)
  L('978-0-00-000039-4', 'Sapiens', 'Yuval Noah Harari', 'Historia', 4),
  L('978-0-00-000040-0', 'Armas, gérmenes y acero', 'Jared Diamond', 'Historia', 2),
  L('978-0-00-000041-7', 'Historia de Chile', 'Francisco Antonio Encina', 'Historia', 2),
  L('978-0-00-000042-4', 'Las venas abiertas de América Latina', 'Eduardo Galeano', 'Historia', 3),
  L('978-0-00-000043-1', 'SPQR', 'Mary Beard', 'Historia', 2),
  L('978-0-00-000044-8', 'La Segunda Guerra Mundial', 'Antony Beevor', 'Historia', 2),
  // Poesía (5)
  L('978-0-00-000045-5', 'Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 'Poesía', 4),
  L('978-0-00-000046-2', 'Desolación', 'Gabriela Mistral', 'Poesía', 2),
  L('978-0-00-000047-9', 'Poemas y antipoemas', 'Nicanor Parra', 'Poesía', 2),
  L('978-0-00-000048-6', 'Altazor', 'Vicente Huidobro', 'Poesía', 2),
  L('978-0-00-000049-3', 'Residencia en la tierra', 'Pablo Neruda', 'Poesía', 2)
];

export const usuarios = [
  { id: 1, nombre: 'María González', correo: 'maria.gonzalez@correo.cl' },
  { id: 2, nombre: 'Pedro Soto', correo: 'pedro.soto@correo.cl' },
  { id: 3, nombre: 'Camila Rojas', correo: 'camila.rojas@correo.cl' },
  { id: 4, nombre: 'Javier Muñoz', correo: 'javier.munoz@correo.cl' },
  { id: 5, nombre: 'Valentina Díaz', correo: 'valentina.diaz@correo.cl' },
  { id: 6, nombre: 'Andrés Fuentes', correo: 'andres.fuentes@correo.cl' },
  { id: 7, nombre: 'Daniela Pérez', correo: 'daniela.perez@correo.cl' },
  { id: 8, nombre: 'Tomás Herrera', correo: 'tomas.herrera@correo.cl' }
];

const P = (usuarioId, isbn, fechaPrestamo, fechaDevolucion, devuelto) => ({
  usuarioId,
  isbn,
  fechaPrestamo,
  fechaDevolucion,
  devuelto
});

// "devuelto: true" = la copia ya volvió a la biblioteca; false = sigue prestada.
export const prestamos = [
  P(1, '978-0-00-000002-8', '2026-11-20', '2026-12-04', false),
  P(1, '978-0-00-000024-0', '2026-11-02', '2026-11-16', true),
  P(2, '978-0-00-000002-8', '2026-11-25', '2026-12-09', false),
  P(2, '978-0-00-000014-1', '2026-11-28', '2026-12-12', false),
  P(3, '978-0-00-000019-6', '2026-12-01', '2026-12-15', false),
  P(3, '978-0-00-000032-5', '2026-11-10', '2026-11-24', true),
  P(4, '978-0-00-000001-1', '2026-12-02', '2026-12-16', false),
  P(4, '978-0-00-000039-4', '2026-12-03', '2026-12-17', false),
  P(5, '978-0-00-000045-5', '2026-11-29', '2026-12-13', false),
  P(5, '978-0-00-000024-0', '2026-12-05', '2026-12-19', false),
  P(6, '978-0-00-000013-4', '2026-11-18', '2026-12-02', true),
  P(6, '978-0-00-000019-6', '2026-12-06', '2026-12-20', false),
  P(7, '978-0-00-000025-7', '2026-12-07', '2026-12-21', false),
  P(7, '978-0-00-000042-4', '2026-12-08', '2026-12-22', false),
  P(8, '978-0-00-000001-1', '2026-11-30', '2026-12-14', false),
  P(8, '978-0-00-000017-2', '2026-12-09', '2026-12-23', false),
  P(8, '978-0-00-000038-7', '2026-12-09', '2026-12-23', false)
];
