// Ilustraciones de respaldo para los productos que no tienen foto (o cuya foto no carga).
// Son dibujos tipo catálogo que hice para la propuesta, sin marcas reales, así que sirven
// mientras no tenga las fotos de verdad del almacén.
// Busco por palabras del nombre: "Arroz grado 1" cae en arroz, "Bebida 3 L" en cola, etc.
import aceite from '../assets/productos/aceite.png';
import amasado from '../assets/productos/amasado.png';
import arroz from '../assets/productos/arroz.png';
import azucar from '../assets/productos/azucar.png';
import cafe from '../assets/productos/cafe.png';
import cola from '../assets/productos/cola.png';
import fideos from '../assets/productos/fideos.png';
import hallulla from '../assets/productos/hallulla.png';
import huevos from '../assets/productos/huevos.png';
import leche from '../assets/productos/leche.png';
import mantequilla from '../assets/productos/mantequilla.png';
import marraqueta from '../assets/productos/marraqueta.png';
import papas from '../assets/productos/papas.png';
import te from '../assets/productos/te.png';

// el orden importa: pruebo de arriba hacia abajo y me quedo con la primera que calce
// (por eso "pan amasado" va antes que el "pan" suelto)
const REGLAS = [
  [/\barroz\b/, arroz],
  [/\bfideo|spaghetti|tallarin|corbata|espiral/, fideos],
  [/\baceite\b/, aceite],
  [/\bazucar\b/, azucar],
  [/\bcafe\b/, cafe],
  [/\bte\b/, te],
  [/\bleche\b/, leche],
  [/\bhuevo/, huevos],
  [/\bmantequilla|margarina/, mantequilla],
  [/\bmarraqueta|pan frances/, marraqueta],
  [/\bhallulla|dobladita/, hallulla],
  [/\bamasado|\bpan\b/, amasado],
  [/\bbebida|cola\b|gaseosa/, cola],
  [/\bpapas? fritas|ramitas|snack/, papas],
];

const limpiar = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function ilustracionDe(nombre) {
  const n = limpiar(nombre);
  const regla = REGLAS.find(([re]) => re.test(n));
  return regla ? regla[1] : '';
}
