# Almacén Ariqueños

Catálogo web con pedido por WhatsApp para un almacén y minimarket de barrio. Es la misma base de la página de la Frutería don Vic, adaptada a minimarket (paleta, textos, categorías y productos de ejemplo), pensada para usarse como plantilla con otros negocios.

## Qué hace

- Catálogo con buscador, filtro por categoría y cinta de ofertas.
- Carrito que arma el pedido y lo envía por WhatsApp, con costo de despacho según sector.
- Los productos se leen en vivo desde una planilla de Google Sheets.
- Link discreto en el pie a la caja del trabajador (`/caja`), solo para el equipo.

## Stack

- **Frontend:** React 19 + Vite, componentes animados de [React Bits](https://reactbits.dev/).
- **Datos:** Google Sheets como base de datos liviana, leída con el endpoint `gviz` (sin backend ni API key).
- **Precios y stock:** se cambian por Telegram con el Worker [trabajador](https://github.com/ManuelMiri/trabajador), que escribe en la misma planilla.
- **Deploy:** GitHub Actions → GitHub Pages.

## Adaptarla a otro negocio

1. `src/data/tienda.js`: nombre, ubicación, frases del título, WhatsApp, dirección, horario, sectores de despacho y link de la caja.
2. `src/data/productos.js`: categorías y productos de respaldo.
3. `src/assets/logo.svg`, `public/favicon.png` y `public/apple-touch-icon.png`: logo e íconos.
4. `src/App.css` (variables de `:root`) y los colores que van en `src/App.jsx`, `src/chispas.js` y los componentes.
5. `index.html`: título, descripción y `theme-color`.

## Planilla

Hoja **Productos**, con las columnas en este orden (A a L):

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Nombre | Categoría | Unidad | Precio | Precio oferta | ¿Hay hoy? | Nota | Descripción | Ideal para | Cómo guardarlo | Foto | Emoji |

- **Unidad:** `unidad`, `kg`, `pack`, `bandeja`, `bolsa`, etc. Con `kg` deja pedir de a medio kilo.
- **¿Hay hoy?:** `Sí` o `No`. Con `No` la tarjeta sale como "Agotado".
- **Foto:** link de Google Drive (compartido con "cualquiera con el enlace"), link directo a una imagen o id de Unsplash. Vacía muestra el emoji.

La planilla tiene que estar compartida como "Cualquier persona con el enlace puede ver".

## Correr en local

```bash
npm install
npm run dev
```

Sin `VITE_SHEET_ID` en el `.env`, la página usa los productos de respaldo de `src/data/productos.js`.

## Publicar

Cada push a `main` arma y publica la página con GitHub Actions. Una sola vez:

1. *Settings → Pages → Source:* **GitHub Actions**.
2. *Settings → Secrets and variables → Actions → Variables:* crear `VITE_SHEET_ID` con el ID de la planilla.

## Estructura

```
src/
  data/tienda.js      datos del negocio
  data/productos.js   productos de respaldo
  data/hoja.js        lectura de la planilla, caché y respaldo
  components/         tarjetas, carrito, fotos
.github/workflows/    deploy automático
```
