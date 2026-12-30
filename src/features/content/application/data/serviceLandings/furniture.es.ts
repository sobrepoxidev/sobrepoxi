// Table and furniture landings, Spanish copy. Owner rule: furniture carries no
// public price, every piece is quoted to measure. Sizes come from the catalogue
// and from the "Mida su espacio" guide (90 cm around, 75 cm high, 60 cm each).
import { LANDING_IMAGES as IMG } from './images';
import type { LandingCopy } from './types';

const STEPS: [string, string][] = [
  ['Idea y medidas', 'Nos contás dónde va, cuántas personas la usan y qué colores te gustan. Con eso definimos medida, madera y base.'],
  ['Escogencia de la madera', 'Se eligen los tablones por su veta y su borde natural. Ahí se decide la forma que va a tener el río.'],
  ['Molde y resina', 'Se arma el molde a la medida, se acomoda la madera y se vacía la resina por capas para que quede pareja y sin burbujas.'],
  ['Lijado, pulido y entrega', 'Se empareja madera y resina, se pule, se monta la base y coordinamos la entrega según tu zona.'],
];

export const tablesEs: LandingCopy = {
  title: 'Mesas de resina epóxica y madera en Costa Rica: mesas río',
  description:
    'Mesas de madera con resina epóxica a la medida en Costa Rica: mesas río, comedores y mesas de centro. Elegí madera, color y base. Cotizá por WhatsApp.',
  keywords:
    'mesas de resina epóxica, mesas de madera con resina Costa Rica, mesas río, mesa río Costa Rica precio, mesas con resina epóxica, comedor de madera con resina, mesa de centro con resina epóxica, mesas de resina y madera',
  serviceType: 'Fabricación de mesas de resina epóxica y madera a la medida',
  crumb: 'Mesas de resina epóxica',
  parent: { label: 'Muebles de madera y resina', href: '/luxury-furniture' },
  eyebrow: 'Mesas río · Comedores · Centro · Bar',
  h1Main: 'Mesas de resina epóxica y madera',
  h1Lead: 'de estilo río, hechas a tu medida en Costa Rica',
  lede: 'Dos tablones de borde natural y un cauce de resina entre ellos. Vos escogés el tamaño, la madera, el color del río y la base; la veta pone el resto y no se repite.',
  heroAlt: 'Mesa río de madera de guanacaste con resina azul y base de acero en un comedor',
  waMessage: 'Hola SobrePoxi, quiero cotizar una mesa de resina y madera',
  facts: [['A la medida', 'largo, ancho y alto'], ['Maderas de aquí', 'guanacaste, cenízaro, laurel y más'], ['Tu color', 'turquesa, azul, celeste, negro o coral'], ['Hechas en Costa Rica', 'con taller en Coronado']],
  intro: {
    heading: '¿Qué es una mesa río?',
    paragraphs: [
      'Es una mesa de madera maciza en la que el centro, o una orilla, se llena con resina epóxica de color. El borde natural del árbol dibuja la forma del río, y por eso dos mesas del mismo tamaño y del mismo color nunca salen iguales.',
      'Sirve para comer todos los días. La superficie queda lisa y sellada, los líquidos se limpian con un paño y lo único que pide es lo mismo que una buena mesa de madera: posafuentes para lo que sale del horno y no arrastrar cosas ásperas.',
    ],
  },
  options: {
    heading: 'Modelos de mesas que podés encargar',
    sub: 'Las medidas son de referencia: se ajustan a tu espacio, y la veta y la resina cambian en cada pieza.',
    items: [
      { name: 'Comedor Pacífico · 8 personas', text: '240 × 100 cm. Tres tablones de guanacaste y dos ríos, uno turquesa y otro azul profundo.', image: IMG.pacificDining, alt: 'Mesa de comedor de guanacaste con dos ríos de resina azul para ocho personas', href: '/product/double-pacific-reef-table' },
      { name: 'Comedor Isla · redondo', text: '130 cm de diámetro. Una isla de guanacaste al centro rodeada de resina azul, sobre pedestal de acero.', image: IMG.islandDining, alt: 'Mesa de comedor redonda de resina azul con isla de madera de guanacaste', href: '/product/island-reef-dining-table' },
      { name: 'Costa Pacífica XL', text: '4 × 2 m. Mesa río de guanacaste y resina turquesa para salas de reunión y casas grandes.', image: IMG.pacificXl, alt: 'Mesa río grande de guanacaste y resina turquesa con base geométrica de acero', href: '/product/pacific-coast-xl-length-4m-width-2m-1' },
      { name: 'Mesa de centro Laguna', text: '90 cm. Una rodaja de guanacaste de 7 cm de espesor con una laguna turquesa, arena y conchas.', image: IMG.lagunaCoffee, alt: 'Mesa de centro redonda de rodaja de madera con resina turquesa', href: '/product/laguna-reef-coffee-table' },
      { name: 'Océano Profundo · oval', text: '2 × 1,5 m. Resina azul profundo con borde vivo, para sala o terraza techada.', image: IMG.deepOcean, alt: 'Mesa oval de resina azul profundo en un comedor', href: '/product/deep-ocean-m-oval-1' },
      { name: 'Mesa de bar Arrecife', text: '70 cm de diámetro y 105 cm de alto, con aro reposapiés y dos bancos altos.', image: IMG.reefBar, alt: 'Mesa alta de bar con tapa de madera y resina turquesa y bancos altos', href: '/product/reef-bar-table' },
    ],
  },
  table: {
    heading: 'Qué medida de mesa necesitás',
    sub: 'Calculado con 60 cm por persona y 90 cm libres alrededor para mover las sillas. La altura normal de un comedor es de unos 75 cm.',
    columns: ['Personas', 'Medida de la mesa', 'Espacio mínimo del cuarto'],
    rows: [
      ['4', '120 – 140 × 80 cm', '3,2 × 2,6 m'],
      ['4 a 6, redonda', '130 cm de diámetro', '3,1 × 3,1 m'],
      ['6', '180 × 90 cm', '3,6 × 2,7 m'],
      ['8', '240 × 100 cm', '4,2 × 2,8 m'],
      ['10', '300 × 100 cm', '4,8 × 2,8 m'],
    ],
  },
  pricing: {
    heading: '¿Cuánto cuesta una mesa de resina y madera?',
    sub: 'Cada mesa se cotiza a la medida, porque no hay dos iguales. Esto es lo que más mueve el precio, para que sepás dónde ajustar si tenés un presupuesto definido.',
    items: [
      ['Tamaño', 'Más largo y más grueso significa más madera, más resina y más horas de lijado.'],
      ['Ancho del río', 'La resina pesa en el costo. Un río angosto baja el precio y se ve igual de bien.'],
      ['Madera', 'Cambia según la especie, el grosor y qué tan especial es la veta del tablón.'],
      ['Base', 'Unas patas de acero sencillas cuestan menos que un pedestal o una base escultórica.'],
      ['Efectos y encapsulados', 'Un color parejo lleva menos trabajo que varias capas, espuma de mar o conchas.'],
    ],
  },
  cases: {
    heading: 'Dos piezas que salieron de nuestro taller',
    sub: 'Trabajos hechos por nosotros, con su proceso en fotos y video.',
    items: [
      {
        tag: 'Un solo tablón',
        name: 'Escritorio Cascada',
        text: '130 × 60 cm. El hueco que traía la madera se volvió una cascada que cae en una poza azul, con un cangrejo en la orilla. En la otra punta hay una caleta de arena.',
        photo: { src: IMG.waterfallDesk, alt: 'Escritorio de un solo tablón de madera maciza con cascada de espuma y poza de resina azul' },
        href: '/product/waterfall-cove-slab-table',
      },
      {
        tag: 'Arena y conchas reales',
        name: 'Mesa Playa',
        text: '2 × 1 m. Mar azul profundo que pasa a turquesa, olas de espuma y una orilla de arena real con conchas y una estrella de mar.',
        photo: { src: IMG.beachTable, alt: 'Mesa de resina epóxica tipo playa con olas de espuma blanca, orilla de arena y una islita' },
        href: '/product/beach-shore-resin-table',
      },
    ],
  },
  steps: { heading: 'Cómo hacemos tu mesa', items: STEPS },
  brief: {
    heading: 'Mandanos esto y te cotizamos',
    sub: 'Una foto del espacio vale más que una descripción larga.',
    items: [
      'Largo y ancho del cuarto, o la medida de la mesa si ya la tenés',
      'Cuántas personas se sientan',
      'El modelo o la foto que más te gustó',
      'Color de resina y si preferís madera clara u oscura',
      'El cantón para coordinar la entrega',
    ],
  },
  faqs: [
    { question: '¿Cuánto cuesta una mesa río en Costa Rica?', answer: 'Se cotiza a la medida según el tamaño, la madera, el ancho del río y la base. Mandanos por WhatsApp las medidas y una foto del espacio y te damos el presupuesto de tu mesa.' },
    { question: '¿Qué madera usan?', answer: 'Maderas de Costa Rica como guanacaste, cenízaro, laurel y roble sabana. La más pedida para mesas río es el guanacaste, por lo ancho de sus tablones y su veta marcada.' },
    { question: '¿Aguanta calor y líquidos?', answer: 'Los líquidos se limpian con un paño húmedo. El calor directo sí puede marcar la resina, así que las ollas y fuentes van sobre un posafuentes, igual que en una mesa de madera fina.' },
    { question: '¿La resina se pone amarilla?', answer: 'Con sol directo todos los días cualquier resina cambia de tono con los años. Bajo techo y con acabado protector se mantiene mucho mejor. Si va en terraza, contanos cuánto sol recibe.' },
    { question: '¿Cuánto tarda la fabricación?', answer: 'Depende del tamaño y del diseño, y se confirma en la cotización. La resina se vacía por capas y necesita curar antes de lijar, por eso no es un mueble de un día para otro.' },
    { question: '¿Hacen mesas con mi propia madera?', answer: 'Mandanos fotos y medidas del tablón. Hay que revisar que esté seco y sano, porque la madera con humedad se mueve y puede separarse de la resina.' },
    { question: '¿Entregan fuera de San José?', answer: 'Sí, coordinamos la entrega según tu zona. Las mesas grandes necesitan embalaje especial y revisar puertas y gradas de antemano.' },
  ],
  related: {
    heading: 'Seguí explorando',
    items: [
      { label: 'Muebles de madera y resina', href: '/luxury-furniture', note: 'Barras, escritorios, consolas y más' },
      { label: 'Precio de una mesa de resina', href: '/guias/precio-mesa-resina-epoxica', note: 'Cómo se arma la cotización' },
      { label: 'Cómo escoger tu mesa río', href: '/guias/escoger-su-mesa', note: 'Medida, madera y color' },
      { label: 'Medí tu espacio', href: '/guias/mida-su-espacio', note: 'Tres medidas antes de encargar' },
      { label: 'Así nace una mesa río', href: '/guias/asi-nace', note: 'El proceso en video' },
      { label: 'Pisos epóxicos premium', href: '/pisos-epoxicos-premium', note: 'Para combinar piso y mesa' },
    ],
  },
  final: { lead: '¿Cómo te imaginás', main: 'tu mesa?', sub: 'Mandanos la medida y un color. Te respondemos con opciones de madera, base y presupuesto.' },
};

export const furnitureEs: LandingCopy = {
  title: 'Muebles de madera y resina de alta gama en Costa Rica',
  description:
    'Muebles de resina epóxica y madera hechos a la medida en Costa Rica: barras, escritorios, islas de cocina, consolas, cabeceras y mesas río. Cotizá por WhatsApp.',
  keywords:
    'muebles de resina epóxica, muebles de madera y resina Costa Rica, muebles de alta gama Costa Rica, muebles a la medida, escritorio de madera con resina, desayunador de resina epóxica, barra de madera y resina, isla de cocina de resina',
  serviceType: 'Fabricación de muebles de madera y resina epóxica a la medida',
  crumb: 'Muebles de madera y resina',
  eyebrow: 'Hechos a la medida en Costa Rica',
  h1Main: 'Muebles de madera y resina epóxica',
  h1Lead: 'de alta gama, para casas, hoteles y oficinas',
  lede: 'Barras, escritorios, islas de cocina, consolas, cabeceras y mesas en madera maciza con resina. Se diseñan para un espacio concreto y se fabrican de una en una.',
  heroAlt: 'Comedor con mesa de madera maciza y resina azul sobre base de acero',
  waMessage: 'Hola SobrePoxi, quiero cotizar un mueble de madera y resina',
  facts: [['A la medida', 'cada pieza para su espacio'], ['Madera maciza', 'con su borde natural'], ['Base en acero o madera', 'según el diseño'], ['Hechos en Costa Rica', 'con taller en Coronado']],
  intro: {
    heading: 'Un mueble que no sale de un catálogo',
    paragraphs: [
      'La madera maciza trae grietas, nudos y bordes irregulares que un mueble en serie descarta. Aquí es al revés: la resina rellena esos vacíos con color y convierte el defecto en el centro de la pieza.',
      'Trabajamos con dueños de casa, restaurantes, hoteles y diseñadores que ya saben qué espacio quieren resolver. Partimos de una medida y una idea, y terminamos en un mueble que calza al centímetro.',
    ],
  },
  options: {
    heading: 'Qué muebles hacemos',
    sub: 'Estos diseños se fabrican a pedido. Medida, madera y color se ajustan a tu proyecto.',
    items: [
      { name: 'Mesas río y comedores', text: 'Para cuatro, ocho o más personas, redondas, ovaladas o rectangulares.', image: IMG.furnitureBanner, alt: 'Mesa río de comedor en madera y resina azul', href: '/mesas-de-resina-epoxica' },
      { name: 'Barras y desayunadores', text: 'Barra Río Celeste: 2,8 m de cenízaro con borde natural y un río de resina celeste.', image: IMG.rioCelesteBar, alt: 'Barra de madera de cenízaro con río de resina celeste', href: '/product/rio-celeste-bar-counter' },
      { name: 'Islas y sobres de cocina', text: 'Isla Papagayo: cubierta de 220 × 90 cm con resina en tonos de mar.', image: IMG.papagayoIsland, alt: 'Isla de cocina con sobre de resina epóxica azul y turquesa', href: '/product/papagayo-river-kitchen-island' },
      { name: 'Escritorios', text: 'Escritorio Arenal: 150 × 70 cm en laurel con resina negra y vetas rojo magma.', image: IMG.arenalDesk, alt: 'Escritorio de madera de laurel con río de resina negra y roja', href: '/product/arenal-lava-desk' },
      { name: 'Consolas y recibidores', text: 'Consola Atardecer: 160 × 40 cm en madera rojiza con resina coral y base de acero.', image: IMG.sunsetConsole, alt: 'Consola de madera rojiza con resina coral', href: '/product/sunset-reef-console-table' },
      { name: 'Cabeceras de cama', text: 'Cabecera Oleaje: tablones de cenízaro cruzados por una banda de resina azul.', image: IMG.headboard, alt: 'Cabecera de cama de cenízaro con banda de resina azul', href: '/product/surf-reef-bed-headboard' },
      { name: 'Cubiertas de baño', text: 'Guanacaste macizo con resina, listo para un lavatorio de sobreponer.', image: IMG.vanity, alt: 'Cubierta de baño de guanacaste y resina azul', href: '/product/river-bathroom-vanity-top' },
      { name: 'Bancas y repisas', text: 'Piezas para corredores, pasillos y paredes que necesitan un acento.', image: IMG.bench, alt: 'Banca de tronco de roble sabana con grietas rellenas de resina verde agua', href: '/product/mangrove-river-bench' },
    ],
  },
  table: {
    heading: 'Maderas para muebles con resina',
    sub: 'La madera define el carácter de la pieza. Estas son algunas de las que trabajamos.',
    columns: ['Madera', 'Cómo se ve', 'Dónde luce'],
    rows: [
      ['Guanacaste', 'Café cálido, veta ancha y tablones grandes', 'Mesas río, comedores y mesas de centro'],
      ['Cenízaro', 'Café oscuro con contraste marcado', 'Barras y cabeceras'],
      ['Laurel', 'De café claro a oscuro, con líneas finas', 'Escritorios y repisas'],
      ['Roble sabana', 'Clara, de tono arena', 'Bancas y ambientes luminosos'],
    ],
  },
  pricing: {
    heading: '¿Cuánto cuesta un mueble de madera y resina?',
    sub: 'Cada mueble se cotiza a la medida. Con las dimensiones y una referencia te damos el presupuesto de tu pieza; estos son los factores que lo definen.',
    items: [
      ['Medidas y grosor', 'Definen cuánta madera y cuánta resina lleva la pieza.'],
      ['Especie y tablón', 'Un tablón ancho, sano y con buena veta cuesta más que uno común.'],
      ['Estructura', 'Bases de acero, herrajes ocultos o cuerpos de cocina se suman al sobre.'],
      ['Uso comercial', 'Una barra de restaurante necesita otra resistencia que una consola de entrada.'],
    ],
  },
  steps: { heading: 'De la idea a la entrega', items: STEPS },
  brief: {
    heading: 'Para cotizar tu mueble',
    sub: 'No hace falta un plano. Con esto alcanza para empezar.',
    items: [
      'Qué mueble necesitás y dónde va',
      'Largo, ancho y alto disponibles',
      'Una foto del espacio y otra de algo que te guste',
      'Uso: casa, oficina, hotel o restaurante',
      'El cantón de entrega',
    ],
  },
  faqs: [
    { question: '¿Hacen muebles a la medida?', answer: 'Sí, todos. Los modelos del sitio son un punto de partida: se cambian medida, madera, color de resina y base según tu espacio.' },
    { question: '¿Cuánto cuesta un mueble de resina epóxica?', answer: 'Depende del tamaño, la madera, la cantidad de resina y la base, y se cotiza a la medida. Mandanos por WhatsApp las dimensiones y una foto de referencia y te damos el presupuesto.' },
    { question: '¿Hacen sobres de cocina y desayunadores en resina?', answer: 'Sí. Se pueden hacer de resina con diseño o de madera con resina. En la cocina hay que usar tabla para cortar y posafuentes para lo caliente.' },
    { question: '¿Trabajan para hoteles, restaurantes y oficinas?', answer: 'Sí. Hacemos barras, mesas, recepciones y mesas de reunión. Contanos cuántas piezas son y la fecha de apertura para planificar la fabricación.' },
    { question: '¿Cómo se cuidan?', answer: 'Paño húmedo y jabón neutro. Evitá esponjas abrasivas, productos con solvente y sol directo todo el día.' },
    { question: '¿Venden solo las bases o patas?', answer: 'Sí, tenemos bases y patas en acero para mesas de madera o resina, y se pueden adaptar a tu tablero.' },
    { question: '¿Se puede ver el trabajo antes de encargar?', answer: 'Escribinos por WhatsApp y coordinamos una visita al taller en Coronado para ver maderas y colores.' },
  ],
  related: {
    heading: 'Seguí explorando',
    items: [
      { label: 'Mesas de resina epóxica', href: '/mesas-de-resina-epoxica', note: 'Mesas río, comedores y centro' },
      { label: 'Catálogo completo', href: '/products', note: 'Todas las piezas y acabados' },
      { label: 'Guía de muebles de resina', href: '/guias/muebles-resina-epoxica-guia', note: 'Tipos, proceso y cuidados' },
      { label: 'Qué podemos hacer', href: '/guias/que-podemos-hacer', note: 'Muebles a pedido, en video' },
      { label: 'La resina es arte', href: '/guias/la-resina-es-arte', note: 'Colores y objetos encapsulados' },
      { label: 'Pisos epóxicos premium', href: '/pisos-epoxicos-premium', note: 'El piso que acompaña al mueble' },
    ],
  },
  final: { lead: 'Contanos', main: 'qué espacio querés resolver', sub: 'Con una medida y una foto empezamos a diseñar tu pieza.' },
};
