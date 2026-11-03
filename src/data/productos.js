// Los productos de verdad salen de la planilla de Google (ver data/hoja.js).
// Este archivo queda de respaldo: se usa si no hay VITE_SHEET_ID o si la planilla no responde.
// Por ahora son productos de ejemplo de un minimarket, con precios de referencia:
// los cambio por los reales del almacén cuando tenga la planilla lista.
//
// unidad: 'unidad' | 'kg' | 'pack' | 'bandeja' | 'bolsa'
//   'pack' es para las promos tipo "2 x $1.000": el precio es por el pack y la nota dice cuántas trae
//   'kg' deja pedir de a medio kilo (pan, cecinas)
// hayHoy: lo uso en vez de stock exacto. Si está en false la tarjeta sale como "Agotado"
// oferta: si tiene precio de oferta, sale en la cinta de ofertas
// descripcion, idealPara y guardar: lo que sale por detrás de la tarjeta (FlipCard)
// foto: id de Unsplash o link de Google Drive (ver Foto.jsx). Vacía = se muestra el emoji.
//   Lo ideal es sacarle foto a los productos reales del almacén y subirlas a Drive
// emoji: queda de respaldo, se muestra si no hay foto o no carga

export const CATEGORIAS = ['Todo', 'Abarrotes', 'Lácteos y huevos', 'Panadería', 'Bebidas', 'Snacks y dulces', 'Conservas', 'Aseo y hogar'];

export const PRODUCTOS = [
  // abarrotes
  { id: 1, nombre: "Arroz grado 1", categoria: "Abarrotes", unidad: "unidad", precio: 1690, nota: "Bolsa de 1 kg", hayHoy: true, foto: "", emoji: "🍚",
    descripcion: "Arroz grano largo grado 1, no se pega.", idealPara: "Almuerzos, arroz graneado y con leche", guardar: "En un lugar seco y cerrado" },
  { id: 2, nombre: "Fideos spaghetti", categoria: "Abarrotes", unidad: "unidad", precio: 990, oferta: 790, nota: "Paquete de 400 g", hayHoy: true, foto: "", emoji: "🍝",
    descripcion: "Fideos de trigo candeal, cocción en 8 minutos.", idealPara: "Tallarines con salsa o con pino", guardar: "En un lugar seco y cerrado" },
  { id: 3, nombre: "Aceite vegetal", categoria: "Abarrotes", unidad: "unidad", precio: 2890, nota: "Botella de 1 L", hayHoy: true, foto: "", emoji: "🫗",
    descripcion: "Aceite vegetal para cocinar y freír.", idealPara: "Frituras, aliños y repostería", guardar: "Lejos del sol y bien tapado" },
  { id: 4, nombre: "Azúcar", categoria: "Abarrotes", unidad: "unidad", precio: 1390, nota: "Bolsa de 1 kg", hayHoy: true, foto: "", emoji: "🍬",
    descripcion: "Azúcar blanca granulada.", idealPara: "Té, café y repostería", guardar: "En un frasco cerrado, lejos de la humedad" },
  { id: 5, nombre: "Harina sin polvos", categoria: "Abarrotes", unidad: "unidad", precio: 1290, nota: "Bolsa de 1 kg", hayHoy: true, foto: "photo-1610725664285-7c57e6eeac3f", emoji: "🌾",
    descripcion: "Harina de trigo sin polvos de hornear.", idealPara: "Pan amasado, sopaipillas y empanadas", guardar: "En un lugar seco y cerrado" },
  { id: 6, nombre: "Sal de mesa", categoria: "Abarrotes", unidad: "unidad", precio: 590, nota: "Bolsa de 1 kg", hayHoy: true, foto: "photo-1646722670581-974d084e0ec0", emoji: "🧂",
    descripcion: "Sal fina yodada.", idealPara: "Cocina del día a día", guardar: "En un lugar seco" },
  { id: 7, nombre: "Té en bolsitas", categoria: "Abarrotes", unidad: "unidad", precio: 2490, nota: "Caja de 100", hayHoy: true, foto: "", emoji: "🍵",
    descripcion: "Té negro en bolsitas.", idealPara: "Once y desayuno", guardar: "Bien cerrado, lejos de olores fuertes" },
  { id: 8, nombre: "Café instantáneo", categoria: "Abarrotes", unidad: "unidad", precio: 4990, nota: "Frasco de 170 g", hayHoy: true, foto: "", emoji: "☕",
    descripcion: "Café instantáneo para preparar al tiro.", idealPara: "Desayuno y once", guardar: "Bien tapado y en lugar seco" },

  // lácteos y huevos
  { id: 9, nombre: "Leche entera", categoria: "Lácteos y huevos", unidad: "unidad", precio: 1190, nota: "Caja de 1 L", hayHoy: true, foto: "", emoji: "🥛",
    descripcion: "Leche entera larga vida.", idealPara: "Desayuno, café con leche y postres", guardar: "Cerrada a temperatura ambiente; abierta, en el refri" },
  { id: 10, nombre: "Huevos", categoria: "Lácteos y huevos", unidad: "bandeja", precio: 5500, nota: "Bandeja de 30", hayHoy: true, foto: "photo-1506976785307-8732e854ad03", emoji: "🥚",
    descripcion: "Huevos de gallina tamaño grande.", idealPara: "Desayunos, queques y tortillas", guardar: "En el refri, con la punta hacia abajo" },
  { id: 11, nombre: "Mantequilla", categoria: "Lácteos y huevos", unidad: "unidad", precio: 2490, nota: "Pan de 250 g", hayHoy: true, foto: "", emoji: "🧈",
    descripcion: "Mantequilla con sal.", idealPara: "Pan, repostería y puré", guardar: "En el refri" },
  { id: 12, nombre: "Queso laminado", categoria: "Lácteos y huevos", unidad: "unidad", precio: 3290, nota: "250 g", hayHoy: true, foto: "", emoji: "🧀",
    descripcion: "Queso gauda laminado.", idealPara: "Sándwich, barros y tostadas", guardar: "En el refri, bien cerrado" },
  { id: 13, nombre: "Yogurt batido", categoria: "Lácteos y huevos", unidad: "pack", precio: 1990, nota: "Pack de 4", hayHoy: true, foto: "", emoji: "🥄",
    descripcion: "Yogurt batido de sabores surtidos.", idealPara: "Colación de los niños", guardar: "En el refri" },

  // panadería
  { id: 14, nombre: "Marraqueta", categoria: "Panadería", unidad: "kg", precio: 2200, hayHoy: true, foto: "", emoji: "🥖",
    descripcion: "Marraqueta del día, crujiente.", idealPara: "Desayuno, once y sándwich", guardar: "En una bolsa de género; al otro día, a la tostadora" },
  { id: 15, nombre: "Hallulla", categoria: "Panadería", unidad: "kg", precio: 2200, hayHoy: true, foto: "", emoji: "🫓",
    descripcion: "Hallulla del día.", idealPara: "Once con palta o con huevo", guardar: "En una bolsa cerrada" },
  { id: 16, nombre: "Pan de molde", categoria: "Panadería", unidad: "unidad", precio: 2490, nota: "Bolsa grande", hayHoy: false, foto: "", emoji: "🍞",
    descripcion: "Pan de molde blanco.", idealPara: "Sándwich y tostadas", guardar: "Bien cerrado, fuera del refri" },

  // bebidas
  { id: 17, nombre: "Bebida 3 L", categoria: "Bebidas", unidad: "unidad", precio: 2990, oferta: 2490, nota: "Sabores surtidos", hayHoy: true, foto: "", emoji: "🥤",
    descripcion: "Bebida gaseosa de 3 litros.", idealPara: "Almuerzo familiar y cumpleaños", guardar: "En lugar fresco; abierta, en el refri" },
  { id: 18, nombre: "Agua mineral", categoria: "Bebidas", unidad: "unidad", precio: 990, nota: "1,6 L, con o sin gas", hayHoy: true, foto: "", emoji: "💧",
    descripcion: "Agua mineral natural.", idealPara: "Para el día y para llevar", guardar: "Lejos del sol" },
  { id: 19, nombre: "Jugo en polvo", categoria: "Bebidas", unidad: "pack", precio: 1000, nota: "4 sobres, rinde 1 L c/u", hayHoy: true, foto: "", emoji: "🧃",
    descripcion: "Jugo en polvo de sabores surtidos.", idealPara: "Almuerzo y colación", guardar: "En lugar seco" },
  { id: 20, nombre: "Jugo néctar", categoria: "Bebidas", unidad: "unidad", precio: 1490, nota: "Caja de 1,5 L", hayHoy: true, foto: "", emoji: "🧃",
    descripcion: "Néctar de fruta surtido.", idealPara: "Desayuno y almuerzo", guardar: "Abierto, en el refri" },

  // snacks y dulces
  { id: 21, nombre: "Papas fritas", categoria: "Snacks y dulces", unidad: "unidad", precio: 1990, nota: "Bolsa de 180 g", hayHoy: true, foto: "", emoji: "🥔",
    descripcion: "Papas fritas corte liso.", idealPara: "Para picar, con la once o la previa", guardar: "Bien cerradas, en lugar seco" },
  { id: 22, nombre: "Galletas de vino", categoria: "Snacks y dulces", unidad: "unidad", precio: 890, hayHoy: true, foto: "", emoji: "🍪",
    descripcion: "Galletas clásicas para el té.", idealPara: "Once y colación", guardar: "En un tarro cerrado" },
  { id: 23, nombre: "Chocolate", categoria: "Snacks y dulces", unidad: "unidad", precio: 1490, nota: "Barra de 150 g", hayHoy: true, foto: "", emoji: "🍫",
    descripcion: "Chocolate de leche en barra.", idealPara: "Antojo y repostería", guardar: "En lugar fresco, lejos del sol" },
  { id: 24, nombre: "Maní salado", categoria: "Snacks y dulces", unidad: "bolsa", precio: 1290, nota: "200 g", hayHoy: true, foto: "", emoji: "🥜",
    descripcion: "Maní tostado y salado.", idealPara: "Para picar", guardar: "Bien cerrado" },

  // conservas
  { id: 25, nombre: "Atún en lata", categoria: "Conservas", unidad: "pack", precio: 2990, oferta: 2490, nota: "Pack de 2", hayHoy: true, foto: "", emoji: "🐟",
    descripcion: "Atún lomitos en aceite.", idealPara: "Ensaladas, sándwich y tallarines", guardar: "Abierto, en un pote en el refri" },
  { id: 26, nombre: "Jurel en lata", categoria: "Conservas", unidad: "unidad", precio: 1890, nota: "425 g", hayHoy: true, foto: "", emoji: "🐟",
    descripcion: "Jurel natural.", idealPara: "Tortillas de jurel y con arroz", guardar: "Abierto, en un pote en el refri" },
  { id: 27, nombre: "Salsa de tomate", categoria: "Conservas", unidad: "unidad", precio: 590, nota: "Caja de 200 g", hayHoy: true, foto: "", emoji: "🍅",
    descripcion: "Salsa de tomate lista.", idealPara: "Tallarines y guisos", guardar: "Abierta, en el refri" },
  { id: 28, nombre: "Mayonesa", categoria: "Conservas", unidad: "unidad", precio: 1990, nota: "Doypack 400 g", hayHoy: true, foto: "", emoji: "🥫",
    descripcion: "Mayonesa tradicional.", idealPara: "Completos, papas y ensaladas", guardar: "Abierta, en el refri" },

  // aseo y hogar
  { id: 29, nombre: "Papel higiénico", categoria: "Aseo y hogar", unidad: "pack", precio: 2990, nota: "4 rollos doble hoja", hayHoy: true, foto: "", emoji: "🧻",
    descripcion: "Papel higiénico doble hoja.", idealPara: "El baño de la casa", guardar: "En lugar seco" },
  { id: 30, nombre: "Lavalozas", categoria: "Aseo y hogar", unidad: "unidad", precio: 1690, nota: "750 ml", hayHoy: true, foto: "", emoji: "🧽",
    descripcion: "Lavalozas concentrado.", idealPara: "Loza y ollas", guardar: "Lejos del alcance de los niños" },
  { id: 31, nombre: "Cloro", categoria: "Aseo y hogar", unidad: "unidad", precio: 990, nota: "1 L", hayHoy: true, foto: "", emoji: "🧴",
    descripcion: "Cloro tradicional.", idealPara: "Baño, cocina y ropa blanca", guardar: "Lejos del alcance de los niños, no mezclar con otros productos" },
  { id: 32, nombre: "Detergente líquido", categoria: "Aseo y hogar", unidad: "unidad", precio: 4990, nota: "3 L", hayHoy: true, foto: "", emoji: "🫧",
    descripcion: "Detergente líquido para ropa.", idealPara: "Lavadora y lavado a mano", guardar: "Lejos del alcance de los niños" },
];
