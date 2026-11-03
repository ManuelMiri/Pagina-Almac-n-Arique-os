// Aquí dejo todos los datos del negocio juntos, así cuando hable con la dueña
// solo cambio este archivo y no tengo que andar buscando por todo el código.
// OJO: lo que dice "PENDIENTE" son datos de relleno que tengo que confirmar con ella.
export const TIENDA = {
  nombre: 'Almacén Ariqueños',
  // va en la etiqueta de arriba del título (PENDIENTE: confirmar comuna/sector)
  ubicacion: 'Talca',
  // el título va en dos partes: lo de arriba queda fijo y abajo van rotando las frases.
  // Ojo con el largo de las frases: la más larga tiene que caber en el recuadro del celular (~20 letras)
  titulo: 'Lo del almacén,',
  frases: ['sin hacer la fila', 'sin salir de la casa', 'directo a tu puerta'],
  // número con código de país y sin el "+", así lo pide WhatsApp (PENDIENTE)
  whatsapp: '56900000000',
  direccion: 'Calle Ejemplo 123, Talca', // PENDIENTE
  horario: 'Lun a Dom · 9:00 a 22:00', // PENDIENTE
  instagram: 'almacen.ariquenos', // PENDIENTE
  // la caja del trabajador (inventario con PIN). Va chiquito en el pie, solo para el equipo
  caja: 'https://trabajador-almacen-ariquenos.marodriguez-catalan.workers.dev/caja',
  pedidoMinimo: 5000,
  // sectores donde reparte y lo que cobra por cada uno (esto se lo tengo que preguntar)
  sectores: [
    { nombre: 'Retiro en el local', costo: 0 },
    { nombre: 'Mismo barrio', costo: 1000 },
    { nombre: 'Barrios cercanos', costo: 2000 },
  ],
};
