// Fotos de respaldo para cuando la columna Foto de la planilla viene vacía.
// Todas son de Unsplash (licencia gratis, se pueden usar sin pagar ni pedir permiso).
// La clave es el nombre del producto "limpio" (sin tildes, minúscula y con guiones).
// Si no hay una clave exacta, uso la más larga con la que empiece el nombre: así
// "harina-con-polvos" o "harina-integral" caen en "harina".
export const FOTOS = {
  // por ahora solo las que calzan con un minimarket; las demás tarjetas muestran el emoji
  // hasta que tenga fotos reales del almacén (en la planilla se puede poner un link de Drive)
  huevos: 'photo-1506976785307-8732e854ad03',
  harina: 'photo-1610725664285-7c57e6eeac3f',
  sal: 'photo-1646722670581-974d084e0ec0',
  miel: 'photo-1558642452-9d2a7deb7f62',
  oregano: 'photo-1737099099970-448f8740df90',
  canela: 'photo-1622798337764-259682f03741',
  pimienta: 'photo-1777483997189-9d934b0f177d',
  bicarbonato: 'photo-1562245376-3f9dae9f0e73',
  carbon: 'photo-1621851709622-e19c9a4f0cc5',
  lena: 'photo-1571040195944-85a412548a43',
};

// Busco la foto por nombre: primero exacta, si no la clave más larga con la que empiece.
// Comparo también sin la "s" final, así "huevo" o "harinas" también encuentran su foto
export function fotoDeRespaldo(slugNombre) {
  if (FOTOS[slugNombre]) return FOTOS[slugNombre];
  const palabras = slugNombre.split('-');
  for (let n = palabras.length; n > 0; n--) {
    const pedazo = palabras.slice(0, n).join('-');
    // pruebo tal cual, sin la "s" y sin "es"
    for (const k of [pedazo, pedazo.replace(/s$/, ''), pedazo.replace(/es$/, '')]) {
      if (FOTOS[k]) return FOTOS[k];
    }
  }
  return '';
}
