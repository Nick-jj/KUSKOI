// data.js — menu data model, i18n strings, helpers
// Exposed on window for the client + admin apps.

const PHOTO = (f) => 'assets/photos/' + f;

// ── UI string dictionary ─────────────────────────────────────
const STRINGS = {
  es: {
    tagline: 'Cocina Peruana & Café · Ambato',
    promosTitle: 'Promociones de la semana',
    promosKicker: 'Esta semana',
    searchPlaceholder: 'Buscar un plato…',
    menu: 'Carta',
    all: 'Todo',
    add: 'Adicional',
    from: 'desde',
    sides: 'Adicionales',
    noResults: 'Sin resultados',
    noResultsSub: 'Probá con otro nombre o categoría.',
    close: 'Cerrar',
    viewMenu: 'Ver la carta',
    soldOut: 'Agotado',
    ingredients: 'Incluye',
    callWaiter: 'Pedir a la mesa',
    footer: 'KUZKOI · Ambato, Ecuador',
    addToOrder: 'Agregar al pedido',
    inOrder: 'En tu pedido',
    myOrder: 'Mi pedido',
    orderNote: 'Nota para cocina',
    orderNotePh: 'Ej: sin cebolla, extra picante…',
    placeOrder: 'Enviar pedido',
    orderSent: '¡Pedido enviado!',
    emptyCart: 'Tu pedido está vacío',
    emptyCartSub: 'Agrega platos desde el menú.',
    tableLabel: 'Mesa',
    totalLabel: 'Total',
    items1: 'ítem',
    itemsN: 'ítems',
  },
  en: {
    tagline: 'Peruvian Kitchen & Coffee · Ambato',
    promosTitle: 'This week’s specials',
    promosKicker: 'This week',
    searchPlaceholder: 'Search a dish…',
    menu: 'Menu',
    all: 'All',
    add: 'Add-on',
    from: 'from',
    sides: 'Sides',
    noResults: 'No results',
    noResultsSub: 'Try another name or category.',
    close: 'Close',
    viewMenu: 'View menu',
    soldOut: 'Sold out',
    ingredients: 'Includes',
    callWaiter: 'Call the table',
    footer: 'KUZKOI · Ambato, Ecuador',
    addToOrder: 'Add to order',
    inOrder: 'In your order',
    myOrder: 'My order',
    orderNote: 'Note for kitchen',
    orderNotePh: 'E.g.: no onion, extra spicy…',
    placeOrder: 'Place order',
    orderSent: 'Order placed!',
    emptyCart: 'Your order is empty',
    emptyCartSub: 'Add dishes from the menu.',
    tableLabel: 'Table',
    totalLabel: 'Total',
    items1: 'item',
    itemsN: 'items',
  },
};

// ── Categories ───────────────────────────────────────────────
const CATEGORIES = [
  { id: 'entradas',  layout: 'cards', name: { es: 'Entradas',   en: 'Starters' } },
  { id: 'ceviches',  layout: 'cards', name: { es: 'Ceviches',   en: 'Ceviches' } },
  { id: 'trilogias', layout: 'cards', name: { es: 'Trilogías',  en: 'Trilogies' } },
  { id: 'desayunos', layout: 'cards', name: { es: 'Desayunos',  en: 'Breakfast' } },
  { id: 'arroces',   layout: 'cards', name: { es: 'Arroces',    en: 'Rice' } },
  { id: 'fuertes',   layout: 'cards', name: { es: 'Fuertes',    en: 'Mains' } },
  { id: 'bebidas',   layout: 'list',  name: { es: 'Bebidas',    en: 'Drinks' } },
  { id: 'postres',   layout: 'list',  name: { es: 'Postres',    en: 'Desserts' } },
];

let _uid = 100;
const uid = () => 'p' + (++_uid);

// helper to build a card item
const card = (cat, es_n, en_n, price, es_d, en_d, photo, extra = {}) => ({
  id: uid(), cat, layout: 'card', photo: photo ? PHOTO(photo) : null,
  name: { es: es_n, en: en_n }, price,
  desc: { es: es_d, en: en_d }, available: true, ...extra,
});
// helper to build a list item (drinks/desserts)
const line = (cat, group, es_n, en_n, price) => ({
  id: uid(), cat, layout: 'line', group,
  name: { es: es_n, en: en_n }, price, available: true,
});

const ITEMS = [
  // ── ENTRADAS ──
  card('entradas', 'Tequeños (4 unidades)', 'Tequeños (4 pcs)', 6.50,
    'Enrollados de harina de trigo, rellenos de lomo salteado, servidos con guacamole.',
    'Wheat-flour rolls filled with lomo saltado, served with guacamole.', null),
  card('entradas', 'Tostones del mar (2 unidades)', 'Sea Tostones (2 pcs)', 7.00,
    'Tortilla frita de maíz, camarones, encurtido de cebollas y aguacate.',
    'Fried corn tortilla, shrimp, pickled onions and avocado.', null),
  card('entradas', 'Causa Acevichada', 'Causa Acevichada', 7.50,
    'Cama de puré de papa criolla, rellena de láminas de aguacate y mayonesa acevichada, mix de mariscos.',
    'Andean potato purée filled with avocado, ceviche-style mayo and a seafood mix.', 'causa-acevichada.jpg', { featured: true }),
  card('entradas', 'Causa Crocante', 'Crispy Causa', 8.00,
    'Cama de puré de papa criolla, rellena de aguacate y mayonesa acevichada, mix de mariscos, con topping de corvina tempurizada.',
    'Andean potato purée with avocado, ceviche-style mayo, seafood mix, topped with tempura sea bass.', null),
  card('entradas', 'Crocante de Camarón', 'Crispy Shrimp', 12.50,
    'Camarones empanizados, servidos con mayonesa de rocoto y ají amarillo. Encurtido.',
    'Breaded shrimp served with rocoto and yellow-chili mayo. Pickles.', null),
  card('entradas', 'Crocante de Pescado', 'Crispy Fish', 11.00,
    'Corvina empanizada, servida con mayonesa de rocoto y ají amarillo. Encurtido.',
    'Breaded sea bass served with rocoto and yellow-chili mayo. Pickles.', null),

  // ── CEVICHES ──
  card('ceviches', 'Ceviche Peruano', 'Peruvian Ceviche', 8.50,
    'Pescado curtido en limón con cebolla y ají peruano en leche de tigre, sobre una cama de lechuga crespa y camote.',
    'Fish cured in lime with onion and Peruvian chili in leche de tigre, over curly lettuce and sweet potato.', 'ceviche-peruano.jpg', { featured: true }),
  card('ceviches', 'Ceviche de Ají Amarillo', 'Yellow-Chili Ceviche', 9.50,
    'Pescado en leche de tigre con cebolla y ají peruano, cama de lechuga y camote. Adicional, salsa de ají amarillo.',
    'Fish in leche de tigre with onion and Peruvian chili, lettuce and sweet potato. Extra yellow-chili sauce.', 'ceviche-aji-amarillo.jpg'),
  card('ceviches', 'Ceviche de Ají Rocoto', 'Rocoto-Chili Ceviche', 9.50,
    'Pescado en leche de tigre con cebolla y ají peruano, cama de lechuga y camote. Adicional, salsa de ají rocoto.',
    'Fish in leche de tigre with onion and Peruvian chili, lettuce and sweet potato. Extra rocoto-chili sauce.', 'ceviche-aji-rocoto.jpg'),
  card('ceviches', 'Ceviche de Jipijapa', 'Jipijapa Ceviche', 10.00,
    'Pescado curtido en cebolla y ají peruano en leche de tigre, tomate cherry, salsa de maní con aguacate.',
    'Fish cured with onion and Peruvian chili in leche de tigre, cherry tomato, peanut-avocado sauce.', null),
  card('ceviches', 'Ceviche Ying Yang', 'Ying Yang Ceviche', 10.00,
    'Pescado en leche de tigre, cama de lechuga y camote. Adicional, salsa de ají amarillo y salsa de ají rocoto.',
    'Fish in leche de tigre, lettuce and sweet potato. Extra yellow-chili and rocoto-chili sauces.', null),
  card('ceviches', 'Ceviche a la Mexicana', 'Mexican-Style Ceviche', 10.00,
    'Pescado curtido en limón con cebolla en leche de tigre, cama de lechuga y aguacate. Adicional, tortilla de trigo frita.',
    'Fish cured in lime with onion in leche de tigre, lettuce and avocado. Extra fried wheat tortilla.', null),
  card('ceviches', 'Porción de camarones', 'Shrimp portion', 1.50,
    'Porción adicional de camarones para tu ceviche.',
    'Extra shrimp portion for your ceviche.', null, { addon: true }),

  // ── TRILOGÍAS ──
  card('trilogias', 'Carretillera', 'Carretillera', 8.00,
    'Porción de ceviche peruano, arroz picante carretillero y una porción de crocante de corvina.',
    'A portion of Peruvian ceviche, spicy carretillero rice and crispy sea bass.', null),
  card('trilogias', 'Chaufa', 'Chaufa', 7.50,
    'Porción de ceviche peruano, arroz en salsa asiática y una porción de crocante de corvina.',
    'A portion of Peruvian ceviche, Asian-style fried rice and crispy sea bass.', null),
  card('trilogias', 'Melosa', 'Melosa', 8.50,
    'Porción de ceviche peruano, arroz meloso y una porción de crocante de corvina.',
    'A portion of Peruvian ceviche, creamy rice and crispy sea bass.', null),
  card('trilogias', 'De Ceviches', 'Ceviche Trio', 7.50,
    '3 porciones: 1 ceviche peruano, 1 ceviche de ají amarillo y 1 ceviche de ají rocoto.',
    '3 portions: Peruvian, yellow-chili and rocoto-chili ceviche.', null),

  // ── DESAYUNOS ──
  card('desayunos', 'Americano', 'American', 7.50,
    'Huevos revueltos o fritos, pancakes o tostadas francesas, tocino. Café americano, capuccino o chocolate.',
    'Scrambled or fried eggs, pancakes or French toast, bacon. American coffee, cappuccino or hot chocolate.', 'desayuno-americano.jpg'),
  card('desayunos', 'Andino', 'Andean', 7.50,
    'Tigrillo, jugo de carne, huevo frito, tocino. Café americano, capuccino o chocolate.',
    'Tigrillo, beef juice, fried egg, bacon. American coffee, cappuccino or hot chocolate.', 'desayuno-andino.jpg'),
  card('desayunos', 'Tostada Acevichada', 'Ceviche Toast', 7.75,
    'Pescado en leche de tigre, guacamole, encurtido, cebolla, cilantro y tomate. Café americano, capuccino o chocolate.',
    'Fish in leche de tigre, guacamole, pickles, onion, cilantro and tomato. Coffee, cappuccino or hot chocolate.', null),
  card('desayunos', 'Tostada de Pollo', 'Chicken Toast', 7.75,
    'Pan de masa madre, pollo desmenuzado, guacamole, tomate cherry confitado, albahaca. Café americano, capuccino o chocolate.',
    'Sourdough, shredded chicken, guacamole, confit cherry tomato, basil. Coffee, cappuccino or hot chocolate.', 'tostada-pollo.jpg'),
  card('desayunos', 'Tostada Peruana', 'Peruvian Toast', 7.75,
    'Pan de masa madre, puré de camote, pescado acevichado en leche de tigre, cebolla, aguacate. Café americano, capuccino o chocolate.',
    'Sourdough, sweet-potato purée, ceviche-style fish in leche de tigre, onion, avocado. Coffee, cappuccino or hot chocolate.', 'tostada-peruana.jpg'),

  // ── ARROCES ──
  card('arroces', 'Arroz Carretillero', 'Carretillero Rice', 12.50,
    'Arroz salteado en ají peruano, acompañado con un mix de mariscos.',
    'Rice stir-fried in Peruvian chili with a seafood mix.', 'arroz-chaufa.jpg', { featured: true }),
  card('arroces', 'Arroz Chaufa de lomo', 'Beef Chaufa Rice', 11.50,
    'Arroz salteado en salsa asiática, con un mix de mariscos y lomo de res.',
    'Asian-style fried rice with a seafood mix and beef.', null),
  card('arroces', 'Arroz Chaufa de pollo', 'Chicken Chaufa Rice', 11.00,
    'Arroz salteado en salsa asiática, con un mix de mariscos y pollo.',
    'Asian-style fried rice with a seafood mix and chicken.', null),
  card('arroces', 'Meloso de mariscos', 'Creamy Seafood Rice', 13.00,
    'Arroz meloso con queso parmesano, base de salsa madre y mix de mariscos. Acompañado de un encurtido.',
    'Creamy rice with parmesan, mother-sauce base and seafood mix. Served with pickles.', null),

  // ── FUERTES ──
  card('fuertes', 'Parihuela completa', 'Full Parihuela', 12.50,
    'Base de ají peruano. Acompañada de mix de mariscos: pulpo, camarón, calamar y langostinos.',
    'Peruvian-chili broth with a seafood mix: octopus, shrimp, squid and prawns.', null, { featured: true }),
  card('fuertes', 'Media parihuela', 'Half Parihuela', 7.00,
    'Base de ají peruano. Acompañada de mix de mariscos: pulpo, camarón, calamar y langostinos.',
    'Peruvian-chili broth with a seafood mix: octopus, shrimp, squid and prawns.', null),
  card('fuertes', 'Lomo Salteado', 'Lomo Saltado', 10.50,
    'Lomo de res salteado en salsa de soya con cebolla y pimientos. Servido con papas fritas y ensalada fresca.',
    'Beef stir-fried in soy with onion and peppers. Served with fries and fresh salad.', null),
  card('fuertes', 'Lomo Mar y Tierra', 'Surf & Turf Beef', 15.00,
    '250 g de lomo de res con camarones salteados al ajillo. Papas y ensalada fresca.',
    '250 g of beef with garlic-sautéed shrimp. Fries and fresh salad.', null),
  card('fuertes', 'Pollo Mar y Tierra', 'Surf & Turf Chicken', 14.50,
    '250 g de pechuga de pollo con camarones salteados al ajillo. Papas y ensalada fresca.',
    '250 g of chicken breast with garlic-sautéed shrimp. Fries and fresh salad.', null),
  card('fuertes', 'Filete de Pollo', 'Chicken Fillet', 9.50,
    '250 g de pechuga de pollo. Papas fritas. Ensalada fresca.',
    '250 g of chicken breast. Fries. Fresh salad.', null),
  card('fuertes', 'Corvina tempurizada', 'Tempura Sea Bass', 12.00,
    '250 g de corvina empanizada. Papas fritas. Ensalada fresca.',
    '250 g of breaded sea bass. Fries. Fresh salad.', null),
  card('fuertes', 'Pescado a lo macho', 'Pescado a lo Macho', 15.00,
    'Corvina empanizada con base de salsa madre, salteada con mix de mariscos: pulpo, calamar, almeja y camarón. Langostino y yuca frita.',
    'Breaded sea bass in mother sauce, sautéed with octopus, squid, clam and shrimp. Prawn and fried cassava.', null),

  // ── BEBIDAS (list) ──
  ...[
    ['Cappuccino', 'Cappuccino', 2.75], ['Mocachino', 'Mochaccino', 3.00],
    ['Expreso', 'Espresso', 1.25], ['Expreso Doble', 'Double Espresso', 1.65],
    ['Late', 'Latte', 2.75], ['Aerocano', 'Aerocano', 2.50],
    ['Americano', 'Americano', 1.75], ['Americano doble', 'Double Americano', 3.00],
  ].map(([es, en, p]) => line('bebidas', 'Café', es, en, p)),
  ...[
    ['Soda', 'Soda', 2.50], ['Coca Cola', 'Coca-Cola', 2.00], ['Fanta', 'Fanta', 2.00],
    ['Inka Cola', 'Inca Kola', 2.00], ['Sprite', 'Sprite', 2.00],
    ['Chicha Morada', 'Chicha Morada', 2.75], ['Jugos', 'Juices', 2.25],
    ['Agua con gas', 'Sparkling Water', 1.75], ['Agua sin gas', 'Still Water', 1.75],
  ].map(([es, en, p]) => line('bebidas', 'Bebidas', es, en, p)),
  ...[
    ['Pilsener', 'Pilsener', 2.50], ['Club', 'Club', 2.50],
    ['Cusqueña Negra', 'Cusqueña Dark', 3.00], ['Cusqueña Dorada', 'Cusqueña Golden', 3.00],
    ['Cusqueña Trigo', 'Cusqueña Wheat', 3.00], ['Royal Dutch', 'Royal Dutch', 3.00],
    ['Pisco Sour', 'Pisco Sour', 6.50], ['Malcriado', 'Malcriado', 8.00],
    ['Malcriado doble', 'Double Malcriado', 10.00], ['Padrino', 'Godfather', 9.50],
    ['Aperol Spritz', 'Aperol Spritz', 7.50], ['Tinto de verano', 'Tinto de Verano', 4.50],
    ['Michelada', 'Michelada', 3.75], ['Coctel en lata', 'Canned Cocktail', 5.00],
    ['Coctel en lata x2', 'Canned Cocktail x2', 9.00],
  ].map(([es, en, p]) => line('bebidas', 'Bebidas Alcohólicas', es, en, p)),

  // ── POSTRES (list) ──
  ...[
    ['Postre en lata', 'Canned Dessert', 4.50],
    ['Brownie con nuez', 'Brownie with Nuts', 3.50],
    ['Brownie sin nuez', 'Brownie without Nuts', 3.50],
  ].map(([es, en, p]) => line('postres', 'Postres', es, en, p)),
  ...[
    ['Postre en lata + Americano', 'Canned Dessert + Americano', 5.50],
    ['Brownie con nuez + Americano', 'Brownie w/ Nuts + Americano', 4.50],
    ['Brownie sin nuez + Americano', 'Brownie w/o Nuts + Americano', 4.50],
  ].map(([es, en, p]) => line('postres', 'Combo Postres', es, en, p)),
];

// Sides shown under Fuertes (and in admin under their category)
const SIDES = [
  { id: 's1', name: { es: 'Porción de arroz', en: 'Rice portion' }, price: 1.25 },
  { id: 's2', name: { es: 'Porción de ensalada', en: 'Salad portion' }, price: 2.50 },
  { id: 's3', name: { es: 'Porción de papas', en: 'Fries portion' }, price: 3.00 },
  { id: 's4', name: { es: 'Porción de tostado', en: 'Toasted corn' }, price: 1.00 },
  { id: 's5', name: { es: 'Porción de yuca frita', en: 'Fried cassava' }, price: 1.00 },
  { id: 's6', name: { es: 'Shot de leche de tigre', en: 'Leche de tigre shot' }, price: 1.00 },
];

// ── Promotions ───────────────────────────────────────────────
const PROMOS = [
  {
    id: 'promo1', active: true, badge: { es: '2x1', en: '2x1' },
    title: { es: 'Martes de Ceviche', en: 'Ceviche Tuesday' },
    desc: { es: '2x1 en Ceviche Peruano, todos los martes del mes.', en: '2-for-1 Peruvian Ceviche, every Tuesday.' },
    price: 8.50, photo: PHOTO('ceviche-peruano.jpg'), days: { es: 'Martes', en: 'Tuesdays' },
  },
  {
    id: 'promo2', active: true, badge: { es: '-15%', en: '-15%' },
    title: { es: 'Desayuno Andino', en: 'Andean Breakfast' },
    desc: { es: 'Desayuno Andino + café a elección a precio especial.', en: 'Andean breakfast + coffee of choice at a special price.' },
    price: 6.40, was: 7.50, photo: PHOTO('desayuno-andino.jpg'), days: { es: 'Lun a Vie · 8–11h', en: 'Mon–Fri · 8–11am' },
  },
  {
    id: 'promo3', active: true, badge: { es: 'Combo', en: 'Combo' },
    title: { es: 'Arroz para compartir', en: 'Rice to Share' },
    desc: { es: 'Arroz Carretillero + 2 bebidas. Ideal para dos.', en: 'Carretillero rice + 2 drinks. Perfect for two.' },
    price: 14.00, was: 16.50, photo: PHOTO('arroz-chaufa.jpg'), days: { es: 'Fin de semana', en: 'Weekends' },
  },
];

const SEED = { categories: CATEGORIES, items: ITEMS, sides: SIDES, promos: PROMOS };

// ── Helpers ──────────────────────────────────────────────────
const money = (n) => '$' + Number(n).toFixed(2);
const tx = (lang, key) => (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.es[key] || key;

Object.assign(window, { KUZKOI_SEED: SEED, KUZKOI_STRINGS: STRINGS, money, tx, PHOTO });
