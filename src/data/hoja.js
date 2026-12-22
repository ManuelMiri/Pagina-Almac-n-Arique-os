import { useEffect, useState } from 'react';
import { CATEGORIAS, PRODUCTOS } from './productos';
import { fotoDeRespaldo } from './fotos';

// Los productos salen de la planilla del almacén (la misma que usa el trabajador).
// No leo la planilla directo: le pido el catálogo al trabajador (el Worker), que me entrega solo
// los datos que van en la página. Así la planilla queda privada, con sus ventas y sus fiados.
//
// Mientras "catalogo" esté en No en la hoja Config, el trabajador responde que no hay catálogo
// y acá se muestran los de productos.js. Al ponerlo en Sí, aparecen los reales solos.
//
// La dirección se puede cambiar en el .env (VITE_CATALOGO_URL), por ejemplo para probar en local.
const URL_CATALOGO = import.meta.env.VITE_CATALOGO_URL || 'https://trabajador-almacen-ariquenos.marodriguez-catalan.workers.dev/catalogo';
const CLAVE_CACHE = 'productos-almacen';

// Quito tildes y paso a minúscula, me sirve para el "Sí"/"Si" y para armar el id
const limpiar = (t) => String(t ?? '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// El id lo saco del nombre ("Palta Hass" -> "palta-hass"). Antes era el número de fila,
// pero si ordenan la planilla se le cambiaban los productos a la gente en el carrito
const slug = (t) => limpiar(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Los de productos.js quedan de respaldo. Les cambio el id al mismo formato de la planilla,
// así el carrito no se descuadra si un día carga uno y otro día el otro
const LOCALES = PRODUCTOS.map((p) => ({ ...p, id: slug(p.nombre), foto: p.foto || fotoDeRespaldo(slug(p.nombre)) }));

// Paso cada producto del catálogo al formato que usa el resto de la página
function aProducto(p) {
  return {
    id: slug(p.nombre),
    nombre: p.nombre,
    categoria: p.categoria,
    unidad: limpiar(p.unidad) || 'unidad',
    precio: p.precio,
    // sin oferta viene en 0: la dejo undefined, que es lo que espera el resto del código
    oferta: p.oferta > 0 ? p.oferta : undefined,
    hayHoy: p.hay,
    nota: p.nota || undefined,
    descripcion: p.descripcion,
    idealPara: p.idealPara,
    guardar: p.guardar,
    // si en la planilla no pusieron foto, uso una de respaldo según el nombre (ver fotos.js)
    foto: p.foto || fotoDeRespaldo(slug(p.nombre)),
    emoji: p.emoji || '🛒',
  };
}

async function traerProductos() {
  const res = await fetch(URL_CATALOGO, { cache: 'no-store' });
  if (!res.ok) throw new Error('El catálogo respondió ' + res.status);
  const { productos } = await res.json();
  if (!Array.isArray(productos) || !productos.length) throw new Error('El catálogo vino vacío');
  return productos.map(aProducto);
}

const leerCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CACHE));
  } catch {
    return null;
  }
};

const guardarCache = (productos) => {
  try {
    localStorage.setItem(CLAVE_CACHE, JSON.stringify(productos));
  } catch {
    /* si no se puede guardar no pasa nada */
  }
};

// Hook que uso en App. Parte con lo último que se bajó (cache) para que la página
// aparezca al tiro, y después lo reemplaza con lo que hay en la planilla ahora.
export function useProductos() {
  const [productos, setProductos] = useState(leerCache);
  const [error, setError] = useState(null);

  useEffect(() => {
    let vivo = true;

    const cargar = () =>
      traerProductos()
        .then((ps) => {
          if (!vivo) return;
          setProductos(ps);
          setError(null);
          guardarCache(ps);
        })
        .catch((e) => {
          if (!vivo) return;
          console.warn('No pude leer el catálogo:', e);
          setError(e);
          // si no hay nada en cache, muestro los de productos.js para que la página no quede vacía
          setProductos((actual) => actual ?? LOCALES);
        });

    cargar();
    // cuando vuelven a la pestaña recargo, por si cambiaron un precio mientras tanto
    const alVolver = () => document.visibilityState === 'visible' && cargar();
    document.addEventListener('visibilitychange', alVolver);
    return () => {
      vivo = false;
      document.removeEventListener('visibilitychange', alVolver);
    };
  }, []);

  return { productos: productos ?? [], cargando: productos === null, error };
}

// Las categorías salen de los productos, respetando el orden que ya tenía.
// Si inventan una categoría nueva en la planilla, aparece al final
export const categoriasDe = (productos) => {
  const usadas = [...new Set(productos.map((p) => p.categoria).filter(Boolean))];
  const conocidas = CATEGORIAS.filter((c) => c === 'Todo' || usadas.includes(c));
  return [...conocidas, ...usadas.filter((c) => !CATEGORIAS.includes(c))];
};
