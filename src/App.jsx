import { useEffect, useMemo, useRef, useState } from 'react';
import RotatingText from './components/reactbits/RotatingText';
import AnimatedContent from './components/reactbits/AnimatedContent';
import GooeyNav from './components/reactbits/GooeyNav';
import ClickSpark from './components/reactbits/ClickSpark';
import { CHISPAS } from './chispas';
import ProductoCard from './components/ProductoCard';
import Foto from './components/Foto';
import Carrito from './components/Carrito';
import { categoriasDe, useProductos } from './data/hoja';
import { TIENDA } from './data/tienda';
import { clp, precioFinal, tinte } from './utils';
import logo from './assets/logo.svg';
import './App.css';

// La mancha del hero (estilo "máscara" de Divi): tres capas de la misma forma, una dentro de otra
const MANCHA = 'M421 76c62 40 109 113 115 190 6 79-30 160-91 210-61 51-147 71-226 54-79-17-151-71-182-145-31-75-21-170 28-235 50-66 140-101 222-104 51-2 95 6 134 30z';

// el check verde de los beneficios del hero
const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l4 4 10-10" />
  </svg>
);

// Guardo el carrito en el navegador para que no se pierda si recargan la página.
// Va con try/catch porque en modo incógnito a veces el localStorage falla.
const leerCarrito = () => {
  try {
    return JSON.parse(localStorage.getItem('carrito-almacen')) ?? {};
  } catch {
    return {};
  }
};

export default function App() {
  const [carrito, setCarrito] = useState(leerCarrito); // { idProducto: cantidad }
  const [categoria, setCategoria] = useState('Todo');
  const [busqueda, setBusqueda] = useState('');
  const [abierto, setAbierto] = useState(false);
  // en qué parte de la página estás, para mover la gota del menú (0 catálogo, 1 contacto)
  const [seccion, setSeccion] = useState(0);
  useEffect(() => {
    const pie = document.getElementById('contacto');
    if (!pie) return;
    const obs = new IntersectionObserver(([e]) => setSeccion(e.isIntersecting ? 1 : 0), { threshold: 0.3 });
    obs.observe(pie);
    return () => obs.disconnect();
  }, []);
  // los productos ahora vienen de la planilla de Google (ver data/hoja.js)
  const { productos, cargando } = useProductos();
  const categorias = useMemo(() => categoriasDe(productos), [productos]);

  useEffect(() => {
    try {
      localStorage.setItem('carrito-almacen', JSON.stringify(carrito));
    } catch {
      /* si no se puede guardar, no pasa nada, el carrito igual funciona */
    }
  }, [carrito]);

  // Una sola función para sumar, restar o sacar: si la cantidad queda en 0, lo borro
  const cambiarCantidad = (producto, cantidad) => {
    setCarrito((c) => {
      const nuevo = { ...c };
      if (cantidad <= 0) delete nuevo[producto.id];
      else nuevo[producto.id] = cantidad;
      return nuevo;
    });
  };

  const items = productos.filter((p) => carrito[p.id]).map((p) => ({ producto: p, cantidad: carrito[p.id] }));
  const ofertas = productos.filter((p) => p.oferta && p.hayHoy);

  // Filtro por categoría y por lo que escriban en el buscador (sin importar tildes)
  const visibles = useMemo(() => {
    const limpiar = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const q = limpiar(busqueda);
    return productos.filter(
      (p) => (categoria === 'Todo' || p.categoria === categoria) && limpiar(p.nombre).includes(q)
    );
  }, [productos, categoria, busqueda]);

  const cantidadItems = items.length;
  const totalPedido = items.reduce((t, { producto, cantidad }) => t + precioFinal(producto) * cantidad, 0);

  // Efecto de scroll tipo Divi: al bajar, cada capa de la mancha del hero baja a su propia
  // velocidad, así se "desarma" un poco y da sensación de profundidad. Lo hago con un
  // requestAnimationFrame para no recalcular en cada evento de scroll, y si la persona tiene
  // "reducir movimiento" activado, las capas se quedan quietas
  const heroRef = useRef(null);
  const capasRef = useRef([]);
  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pendiente = false;
    const mover = () => {
      pendiente = false;
      if (!heroRef.current) return;
      const y = quieto.matches ? 0 : Math.max(0, -heroRef.current.getBoundingClientRect().top);
      [0.18, 0.36, 0.6].forEach((v, i) => {
        const capa = capasRef.current[i];
        if (capa) capa.style.transform = `translateY(${y * v}px)`;
      });
    };
    const alScroll = () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(mover);
      }
    };
    window.addEventListener('scroll', alScroll, { passive: true });
    window.addEventListener('resize', alScroll);
    mover();
    return () => {
      window.removeEventListener('scroll', alScroll);
      window.removeEventListener('resize', alScroll);
    };
  }, []);

  return (
    <>
      <nav className="nav">
        {/* el logo te devuelve al comienzo de la página */}
        <a
          href="#"
          className="marca"
          aria-label="Volver al inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {/* el logo trae el nombre escrito, pero en chico no se lee, así que lo dejo también en texto */}
          <img src={logo} alt="" className="marca__logo" width="40" height="44" />
          <span className="marca__nombre">{TIENDA.nombre}</span>
        </a>
        {/* GooeyNav de React Bits. La gota se mueve sola según dónde estés:
            catálogo mientras navegas, contacto al llegar al pie, y mi pedido con el carrito abierto */}
        <GooeyNav
          theme="light"
          size="sm"
          color="#16325c"
          activeTextColor="#fffdf8"
          colors={['#d62828', '#f7b801', '#23518f']}
          particleCount={12}
          animationTime={450}
          activeIndex={seccion}
          // Catálogo y Contacto son links normales (#catalogo, #contacto) y el scroll suave lo hace
          // el CSS. La gota la muevo al tiro al tocar (antes esperaba a que terminara el scroll).
          // Mi pedido no mueve la gota: abre el carrito, que igual tapa el menú
          onChange={(i) => (i === 2 ? setAbierto(true) : setSeccion(i))}
          items={[
            { label: 'Catálogo', href: '#catalogo' },
            { label: 'Contacto', href: '#contacto' },
            {
              label: (
                <>
                  Mi pedido
                  {cantidadItems > 0 && <span className="burbuja">{cantidadItems}</span>}
                </>
              ),
            },
          ]}
          className="nav__menu"
          style={{ '--gn-frame': 'rgba(255, 253, 248, 0.85)', '--gn-ink': '#16325c', '--gn-muted': '#4a463d' }}
        />
      </nav>
      {/* el toldo a rayas, igual que el del logo */}
      <div className="toldo" aria-hidden="true" />

      <header className="hero" ref={heroRef}>
        {/* Fondo estilo Divi: degradado + patrón de puntos + mancha en capas. Todo decorativo */}
        <div className="hero__fondo" aria-hidden="true">
          <div className="hero__patron" />
          <svg className="hero__mancha" viewBox="0 0 600 600">
            <g ref={(el) => (capasRef.current[0] = el)}>
              <path className="capa capa--1" d={MANCHA} fill="#fdeec4" />
            </g>
            <g ref={(el) => (capasRef.current[1] = el)}>
              <g transform="translate(66 66) scale(.78)"><path className="capa capa--2" d={MANCHA} fill="#fde39a" /></g>
            </g>
            <g ref={(el) => (capasRef.current[2] = el)}>
              <g transform="translate(138 138) scale(.54)"><path className="capa capa--3" d={MANCHA} fill="#fbd468" /></g>
            </g>
          </svg>
        </div>

        <div className="hero__grilla">
          <div className="hero__texto">
            <p className="hero__kicker"><span className="kicker__rubro">Almacén y minimarket en </span>{TIENDA.ubicacion}</p>
            {/* Arriba "Lo del almacén," fijo (con una sombra para darle relieve; antes era el DepthText,
                pero repetía el texto muchas veces y los lectores de pantalla lo leían todo) y abajo
                las frases rotando en el recuadro amarillo, como cartel de oferta (RotatingText) */}
            <h1 className="hero__titulo">
              <span className="hero__linea">{TIENDA.titulo}</span>
              <RotatingText texts={TIENDA.frases} className="resaltado" rotationInterval={3200} />
            </h1>
            <p className="hero__bajada">
              Elige lo que necesitas, te armamos el pedido y te lo llevamos a la casa. Pagas al recibir.
            </p>
            <div className="hero__acciones">
              <a href="#catalogo" className="btn btn--primario">Ver productos</a>
              <a href="#ofertas" className="btn btn--fantasma">Ver ofertas</a>
            </div>
            <ul className="hero__beneficios">
              <li><Check /> Precios al día</li>
              <li><Check /> Pago al recibir</li>
              <li><Check /> Pedido por WhatsApp</li>
            </ul>
          </div>

          {/* A la derecha: el logo en su círculo y adelante una tarjeta con un pedido de ejemplo,
              así se entiende al tiro cómo funciona. Dice "Ejemplo" para que nadie crea que es real */}
          <AnimatedContent className="hero__escena" distance={30} scale={0.92} duration={0.9} delay={0.15}>
            <div className="hero__logo">
              <img src={logo} alt="Logo Almacén Ariqueños" width="200" height="220" />
            </div>
            <div className="pedido-ejemplo" aria-label="Ejemplo de pedido por WhatsApp">
              <p className="pedido-ejemplo__titulo">Ejemplo de pedido</p>
              <div className="pedido-ejemplo__burbuja">
                <strong>¡Hola! Quiero:</strong>
                <span><span>2 × Leche entera</span><span>$2.380</span></span>
                <span><span>1 kg Marraqueta</span><span>$2.200</span></span>
                <span><span>1 × Aceite vegetal</span><span>$2.490</span></span>
                <span className="pedido-ejemplo__total"><span>Total</span><span>$7.070</span></span>
              </div>
              <p className="pedido-ejemplo__estado">
                <svg width="18" height="12" viewBox="0 0 24 14" fill="none" stroke="#2f80ed" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M1 7l4 4 8-9M9 11l1 1 9-10" /></svg>
                Pedido enviado
              </p>
            </div>
          </AnimatedContent>
        </div>

        {/* divisor de ola (como los de Divi) que entra en la franja azul de ofertas */}
        <svg className="hero__ola" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 C240 10 420 10 720 40 C1020 70 1200 70 1440 30 V80 H0Z" fill={ofertas.length ? '#16325c' : '#f7f4ec'} />
        </svg>
      </header>

      {ofertas.length > 0 && (
        <section id="ofertas" className="ofertas">
          <div className="ofertas__dentro">
            <AnimatedContent distance={40}>
              <h2>Ofertas</h2>
            </AnimatedContent>
            {/* las ofertas en una grilla de tarjetas blancas, con lo que te ahorras bien a la vista */}
            <div className="ofertas__grilla">
              {ofertas.map((p) => (
                <div key={p.id} className="oferta">
                  <div className="oferta__foto-caja" style={{ background: tinte(p.categoria) }}>
                    <Foto producto={p} w={140} className="oferta__foto" />
                  </div>
                  <div className="oferta__info">
                    <span className="oferta__nombre">{p.nombre}</span>
                    <span className="oferta__precio">
                      <s>{clp(p.precio)}</s> <strong>{clp(p.oferta)}</strong>
                    </span>
                    <span className="oferta__ahorro">Ahorras {clp(p.precio - p.oferta)}</span>
                  </div>
                  <ClickSpark {...CHISPAS} sparkColor={['#16325c', '#f7b801']} className="oferta__chispa">
                    <button
                      className="oferta__mas"
                      onClick={() => cambiarCantidad(p, (carrito[p.id] ?? 0) + 1)}
                      aria-label={`Agregar ${p.nombre}`}
                    >
                      +
                    </button>
                  </ClickSpark>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <main id="catalogo" className="catalogo">
        <AnimatedContent className="catalogo__top" distance={40}>
          <h2>Catálogo</h2>
          <input
            className="buscador"
            type="search"
            placeholder="Buscar: arroz, aceite…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </AnimatedContent>

        <AnimatedContent distance={30} delay={0.08}>
        <div className="filtros" role="tablist">
          {categorias.map((c) => (
            <button key={c} className={`filtro ${c === categoria ? 'filtro--on' : ''}`} onClick={() => setCategoria(c)}>
              {c}
            </button>
          ))}
        </div>
        </AnimatedContent>

        {cargando ? (
          <p className="sin-resultados">Cargando los productos…</p>
        ) : visibles.length === 0 ? (
          <p className="sin-resultados">No encontramos "{busqueda}". Pregúntanos por WhatsApp, quizás lo tenemos en bodega.</p>
        ) : (
          <div className="grilla">
            {/* cada tarjeta sube al entrar en pantalla; el delay según su posición hace que
                las de una misma fila aparezcan en cascada y no todas de golpe */}
            {visibles.map((p, i) => (
              <AnimatedContent key={p.id} distance={50} delay={(i % 4) * 0.07} threshold={0.1}>
                <ProductoCard producto={p} cantidad={carrito[p.id] ?? 0} onCambiar={cambiarCantidad} />
              </AnimatedContent>
            ))}
          </div>
        )}
      </main>

      <AnimatedContent as="section" className="como" distance={50}>
        <h2>¿Cómo funciona?</h2>
        {/* los tres pasos en una franja amarilla, cada uno con su número */}
        <ol className="como__pasos">
          <li><span className="como__num">1</span><strong>Arma tu pedido</strong>Suma lo que necesites desde el catálogo.</li>
          <li><span className="como__num">2</span><strong>Envíalo por WhatsApp</strong>Te confirmamos el total.</li>
          <li><span className="como__num">3</span><strong>Recíbelo en tu casa</strong>O retíralo en el local. Pagas al recibir.</li>
        </ol>
      </AnimatedContent>

      <footer id="contacto" className="pie">
        <div className="pie__dentro">
          <div>
            <strong>{TIENDA.nombre}</strong>
            <p>{TIENDA.direccion} · {TIENDA.horario}</p>
            <a className="pie__equipo" href={TIENDA.caja} rel="nofollow noreferrer">Acceso equipo</a>
          </div>
          <div className="pie__links">
            <a className="pie__wsp" href={`https://wa.me/${TIENDA.whatsapp}`} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a>
            <a className="pie__ig" href={`https://instagram.com/${TIENDA.instagram}`} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </footer>

      {/* botón flotante en el celular para abrir el pedido sin subir hasta arriba */}
      {cantidadItems > 0 && !abierto && (
        <div className="flotante">
          <span>
            {cantidadItems} {cantidadItems === 1 ? 'producto' : 'productos'} · <strong>{clp(totalPedido)}</strong>
          </span>
          <button className="flotante__btn" onClick={() => setAbierto(true)}>Ver pedido</button>
        </div>
      )}

      <Carrito
        abierto={abierto}
        onCerrar={() => setAbierto(false)}
        items={items}
        onCambiar={cambiarCantidad}
        onVaciar={() => setCarrito({})}
      />
    </>
  );
}
