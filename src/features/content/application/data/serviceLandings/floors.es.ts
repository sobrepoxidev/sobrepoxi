// Floor landings, Spanish copy. Owner rules that every line here respects:
// one price reference (₡75.000 – ₡96.100 per m², 5 mm, VAT included), never
// multiplied by the area, never in dollars, and the exact total comes from the
// site visit, which may have a cost.
import { LANDING_IMAGES as IMG } from './images';
import type { LandingCopy } from './types';

const PARENT = { label: 'Pisos epóxicos', href: '/epoxy-floors' };

const PRICE_FACT: [string, string] = ['₡75.000 – ₡96.100', 'por m² instalado, IVA incluido'];
const THICKNESS_FACT: [string, string] = ['5 mm', 'espesor estándar del sistema'];

const PRICE_ANSWER =
  'El precio orientativo es de ₡75.000 a ₡96.100 por m² instalado, IVA incluido, con el sistema estándar de 5 mm. Ese rango no se multiplica por el área: el total exacto lo confirma la visita técnica, que revisa humedad, nivelación, acceso y estado del piso actual.';

const STEPS: [string, string][] = [
  ['Visita técnica', 'Medimos el área y revisamos humedad, nivelación, grietas y accesos. Ahí se define el sistema, el espesor y el total exacto. Si la visita tiene costo, se conversa al coordinarla.'],
  ['Preparación del concreto', 'Esmerilado mecánico con aspiración de polvo, reparación de grietas y perfilado. De este paso depende que el piso pegue bien y no se levante.'],
  ['Aplicación por capas', 'Imprimante, capa base de resina y el acabado que elegiste: metálico, mármol, escamas, color sólido o industrial.'],
  ['Sellado y entrega', 'Capa protectora de poliuretano o poliaspártico. Se camina a las 24 horas y se usa por completo entre los 5 y los 7 días.'],
];

export const residentialEs: LandingCopy = {
  title: 'Pisos epóxicos para casas en Costa Rica: sala y cochera',
  description:
    'Pisos epóxicos residenciales para sala, cocina, baño, terraza y cochera en Costa Rica. ₡75.000 – ₡96.100 por m² instalado, IVA incluido. Cotizá por WhatsApp.',
  keywords:
    'pisos epóxicos residenciales, pisos epóxicos para casas, piso epóxico para casa Costa Rica, pisos epóxicos para interiores, piso para cochera Costa Rica, piso epóxico para baño, piso epóxico para cocina',
  serviceType: 'Instalación de pisos epóxicos residenciales',
  crumb: 'Residenciales',
  parent: PARENT,
  eyebrow: 'Casas y apartamentos · Todo Costa Rica',
  h1Main: 'Pisos epóxicos residenciales',
  h1Lead: 'para la casa entera, de la cochera a la sala',
  lede: 'Un piso continuo, sin juntas donde se junte la mugre, que se limpia con agua y jabón neutro. Lo instalamos en salas, cocinas, baños, dormitorios, terrazas y cocheras, y muchas veces sin quitar el piso que ya tenés.',
  heroAlt: 'Sala de una casa con piso epóxico de efecto mármol blanco con vetas grises y doradas',
  waMessage: 'Hola SobrePoxi, quiero cotizar un piso epóxico para mi casa',
  facts: [PRICE_FACT, THICKNESS_FACT, ['24 horas', 'para volver a caminar encima'], ['Sin juntas', 'una sola superficie continua']],
  intro: {
    heading: '¿Vale la pena un piso epóxico en una casa?',
    paragraphs: [
      'Vale la pena cuando querés un piso de una sola pieza, fácil de limpiar y con un acabado que no se consigue en cerámica. También cuando el piso actual está feo pero firme: si la cerámica está bien pegada y no hay humedad subiendo, se puede aplicar encima y te ahorrás demoler y botar escombro.',
      'No siempre es la mejor opción. Si el concreto tiene humedad activa o las piezas suenan huecas, primero hay que resolver eso. Y si preferís un piso que no muestre ni una raya fina, un color claro o las escamas perdonan mucho más que un negro espejo. Eso se conversa en la visita, antes de que gastés un colón.',
    ],
  },
  options: {
    heading: 'Pisos epóxicos por ambiente',
    sub: 'Cada espacio pide algo distinto. Estos son los acabados que mejor funcionan en una casa.',
    items: [
      { name: 'Sala y comedor', text: 'Efecto mármol o metálico: es el ambiente donde el piso se ve completo y donde el diseño más luce.', image: IMG.marbleGray, alt: 'Piso epóxico efecto mármol gris y dorado en área social de una casa', href: '/product/beige-gold-epoxy-floor' },
      { name: 'Dormitorios', text: 'Negro sparkle o color sólido. Con una alfombra al lado de la cama se siente cálido y se barre en minutos.', image: IMG.bedroom, alt: 'Dormitorio moderno con piso epóxico negro brillante y alfombra clara', href: '/product/black-sparkle-epoxy-floor-interiors' },
      { name: 'Cochera', text: 'Escamas decorativas: tienen textura, disimulan el polvo y aguantan aceite, llantas y agua.', image: IMG.flakes, alt: 'Piso epóxico con escamas decorativas, acabado recomendado para cocheras', href: '/guias/pisos-epoxicos-para-cocheras' },
      { name: 'Cocina', text: 'Color sólido autonivelante con acabado antideslizante. No hay fragua que se manche de grasa.', image: IMG.solid, alt: 'Piso epóxico autonivelante de color sólido, liso y sin juntas', href: '/guias/pisos-epoxicos-modernos-para-interiores' },
      { name: 'Pasillos y garaje techado', text: 'Negro con destellos: refleja la luz y hace ver más amplio un espacio angosto.', image: IMG.sparkleGarage, alt: 'Garaje angosto con piso epóxico negro con destellos', href: '/product/black-sparkle-epoxy-floor' },
      { name: 'Terraza y corredor', text: 'Resina con textura antideslizante y capa protectora que retrasa el cambio de tono por el sol.', image: IMG.terrace, alt: 'Terraza con piso de resina color arena con vetas turquesa y conchas encapsuladas', href: '/product/shell-reef-terrace-floor' },
    ],
  },
  table: {
    heading: 'Qué acabado elegir en cada cuarto',
    sub: 'Una guía rápida para llegar a la visita con la idea más clara.',
    columns: ['Ambiente', 'Acabado recomendado', 'Lo que hay que cuidar'],
    rows: [
      ['Sala y comedor', 'Metálico o efecto mármol', 'Fieltros en las patas de sillas y sillones'],
      ['Cocina', 'Color sólido con antideslizante', 'Limpiar rápido la grasa para que no patine'],
      ['Baño', 'Escamas o aditivo antideslizante', 'La pendiente hacia el desagüe se revisa en la visita'],
      ['Dormitorio', 'Color sólido o sparkle', 'Los tonos oscuros muestran más el polvo'],
      ['Cochera', 'Escamas', 'Esperar la semana de curado antes de meter el carro'],
      ['Terraza', 'Escamas o resina con textura', 'Capa protectora con resistencia al sol'],
    ],
  },
  pricing: {
    heading: '¿Cuánto cuesta un piso epóxico para una casa?',
    sub: PRICE_ANSWER,
    items: [
      ['Estado del piso actual', 'Un concreto parejo se prepara rápido. Grietas, desniveles o cerámica suelta suman trabajo antes de aplicar la resina.'],
      ['Acabado', 'Un color sólido lleva menos mano de obra que un metálico, donde el diseño se trabaja a mano.'],
      ['Accesos y muebles', 'Un apartamento en un tercer piso o una casa amueblada necesitan más logística que una casa vacía.'],
      ['Ubicación', 'Trabajamos en todo el país. Fuera del Gran Área Metropolitana se coordinan los viáticos.'],
    ],
  },
  steps: { heading: 'Cómo es la instalación en una casa habitada', items: STEPS },
  brief: {
    heading: 'Mandanos esto y te orientamos en el mismo chat',
    sub: 'Con estos datos te damos una idea seria antes de la visita.',
    items: [
      'Los metros cuadrados, aunque sean aproximados',
      'Dos o tres fotos del piso como está hoy',
      'Qué hay debajo: concreto, cerámica, porcelanato o terrazo',
      'El cantón y si la casa está habitada',
      'Una foto de un acabado que te guste',
    ],
  },
  faqs: [
    { question: '¿Cuánto cuesta un piso epóxico para una casa en Costa Rica?', answer: PRICE_ANSWER },
    { question: '¿Se puede poner piso epóxico encima de la cerámica?', answer: 'En la mayoría de los casos sí, siempre que las piezas estén firmes y no haya humedad subiendo. En la visita se golpean las piezas para ubicar las que suenan huecas, porque esas hay que quitarlas y rellenar antes de aplicar.' },
    { question: '¿Tengo que salir de la casa mientras lo instalan?', answer: 'No siempre. Se puede trabajar por ambientes, pero el área recién aplicada no se pisa durante 24 horas y conviene mantener ventilada la casa. Si se hace todo el primer piso de una vez, lo más cómodo es planear unos días fuera.' },
    { question: '¿Cuánto tarda la instalación?', answer: 'Una residencia de 50 a 100 m² toma entre 3 y 5 días de trabajo. Se camina a las 24 horas y se usa por completo entre los 5 y los 7 días.' },
    { question: '¿Es resbaloso para niños o adultos mayores?', answer: 'Un acabado muy brillante y mojado sí puede resbalar, igual que un porcelanato pulido. Por eso en baños, cocinas, cocheras y terrazas se usa textura antideslizante.' },
    { question: '¿Se raya?', answer: 'Resiste bien el uso diario, pero no es a prueba de todo: arrastrar un mueble pesado o caminar con arena en los zapatos puede dejar marcas finas. Fieltros en las patas y una alfombra en la entrada resuelven casi todo.' },
    { question: '¿Cómo se limpia?', answer: 'Escoba suave o mopa y agua con jabón neutro. No necesita cera ni se le limpia la fragua, porque no tiene.' },
  ],
  related: {
    heading: 'Seguí explorando',
    items: [
      { label: 'Pisos epóxicos decorativos', href: '/pisos-epoxicos-decorativos', note: 'Metálicos, mármol, sparkle y 3D' },
      { label: 'Pisos epóxicos premium', href: '/pisos-epoxicos-premium', note: 'Residencias de alta gama' },
      { label: 'Piso epóxico o porcelanato', href: '/guias/piso-epoxico-vs-porcelanato', note: 'Comparación honesta para tu casa' },
      { label: 'Precio de un piso para cochera', href: '/guias/cuanto-cuesta-piso-epoxico-cochera', note: 'Qué lo sube y qué lo baja' },
      { label: 'Precios de pisos epóxicos 2026', href: '/guias/precios-pisos-epoxicos-costa-rica', note: 'La guía completa de costos' },
      { label: 'Mesas de resina y madera', href: '/mesas-de-resina-epoxica', note: 'Para combinar con el piso nuevo' },
    ],
  },
  final: { lead: '¿Qué cuarto', main: 'empezamos?', sub: 'Mandanos los metros y una foto del piso actual. Te respondemos con el acabado que conviene y coordinamos la visita.' },
};

export const decorativeEs: LandingCopy = {
  title: 'Pisos epóxicos decorativos y con diseño en Costa Rica',
  description:
    'Pisos epóxicos con diseño en Costa Rica: metálicos, efecto mármol, sparkle o escarchado, escamas y 3D. ₡75.000 – ₡96.100 por m² instalado, IVA incluido.',
  keywords:
    'pisos epóxicos decorativos, pisos epóxicos con diseño, diseños de pisos epóxicos, piso escarchado, pisos epóxicos 3D, pisos metálicos epóxicos, piso epóxico tipo mármol, mármol líquido para pisos',
  serviceType: 'Instalación de pisos epóxicos decorativos',
  crumb: 'Decorativos',
  parent: PARENT,
  eyebrow: 'Metálico · Mármol · Sparkle · Escamas · 3D',
  h1Main: 'Pisos epóxicos decorativos',
  h1Lead: 'con diseño propio, no un patrón repetido',
  lede: 'La resina se trabaja líquida, así que cada piso queda distinto: las vetas, los reflejos y las profundidades se forman en el sitio. Elegís el efecto y los colores, y aprobás una muestra antes de empezar.',
  heroAlt: 'Piso epóxico decorativo metálico negro con vetas doradas',
  waMessage: 'Hola SobrePoxi, quiero cotizar un piso epóxico decorativo',
  facts: [PRICE_FACT, THICKNESS_FACT, ['Muestra', 'de color antes de instalar'], ['Irrepetible', 'cada piso se trabaja a mano']],
  intro: {
    heading: '¿Qué es un piso epóxico con diseño?',
    paragraphs: [
      'Es un piso de resina en el que el acabado se hace en obra, con pigmentos, polvo metálico, escamas o destellos, en lugar de venir impreso de fábrica. Por eso no hay piezas ni juntas: el dibujo corre de pared a pared.',
      'A estos pisos se les conoce por muchos nombres. «Mármol líquido» y «porcelanato líquido» suelen referirse a los autonivelantes brillantes; «escarchado» o «sparkle» es el que lleva destellos; y «3D» se usa casi siempre para los metálicos, porque la luz les da profundidad. Todos parten del mismo sistema de resina.',
    ],
  },
  options: {
    heading: 'Diseños de pisos epóxicos',
    sub: 'Ocho puntos de partida. Los colores se pueden cambiar en todos.',
    items: [
      { name: 'Efecto mármol blanco y dorado', text: 'Base clara con vetas grises y doradas. Da luz y combina con casi cualquier mueble.', image: IMG.marbleGold, alt: 'Piso epóxico decorativo efecto mármol blanco con vetas doradas', href: '/product/beige-gold-epoxy-floor' },
      { name: 'Efecto mármol gris', text: 'Vetas largas en grises con toques dorados, para áreas sociales y pasillos amplios.', image: IMG.marbleGray, alt: 'Piso epóxico decorativo efecto mármol gris y dorado de alto brillo' },
      { name: 'Negro con vetas doradas', text: 'Fondo negro profundo y líneas doradas finas. Es el que más llama la atención en una entrada.', image: IMG.blackGold, alt: 'Piso epóxico negro brillante con vetas doradas', href: '/product/black-mirror-epoxy-floor' },
      { name: 'Sparkle o escarchado', text: 'Negro con destellos que se mueven con la luz. Luce en baños, tiendas y garajes.', image: IMG.sparkleHall, alt: 'Piso epóxico escarchado negro con destellos', href: '/product/black-sparkle-epoxy-floor' },
      { name: 'Magma', text: 'Rojo profundo con vetas orgánicas. Un piso para que se hable de él.', image: IMG.magma, alt: 'Piso epóxico decorativo rojo con efecto magma', href: '/product/piso-epoxico-rojo-magma' },
      { name: 'Playa con encapsulados', text: 'Tono arena, vetas turquesa y conchas dentro de la resina, pensado para terrazas.', image: IMG.terrace, alt: 'Piso de resina tipo playa con conchas y vetas turquesa', href: '/product/shell-reef-terrace-floor' },
      { name: 'Escamas decorativas', text: 'Partículas de varios colores con textura. El más práctico cuando hay agua o mucho paso.', image: IMG.flakes, alt: 'Piso epóxico con escamas decorativas multicolor' },
      { name: 'Color sólido autonivelante', text: 'Un solo tono, liso como espejo. Minimalista y fácil de combinar.', image: IMG.solid, alt: 'Piso epóxico de color sólido con acabado espejo' },
    ],
  },
  table: {
    heading: 'Cómo comparar los acabados',
    sub: 'Lo que se ve en la foto y lo que se vive todos los días.',
    columns: ['Acabado', 'Cómo se ve', 'Dónde funciona mejor', 'Qué tomar en cuenta'],
    rows: [
      ['Metálico o 3D', 'Profundidad y reflejos que cambian con la luz', 'Salas, recepciones, showrooms', 'El dibujo exacto no se puede copiar de una foto'],
      ['Efecto mármol', 'Vetas largas sobre fondo claro u oscuro', 'Áreas sociales y baños amplios', 'Se define hacia dónde corren las vetas'],
      ['Sparkle o escarchado', 'Destellos sobre fondo oscuro', 'Tiendas, baños, garajes', 'En negro se nota más el polvo'],
      ['Escamas', 'Granulado de varios colores', 'Cocheras, gimnasios, terrazas', 'Tiene textura, no queda como espejo'],
      ['Color sólido', 'Liso y uniforme', 'Oficinas, clínicas, cocinas', 'Los defectos del concreto se corrigen antes'],
    ],
  },
  pricing: {
    heading: '¿Cuánto cuesta un piso epóxico decorativo?',
    sub: PRICE_ANSWER,
    items: [
      ['Trabajo del diseño', 'Un metálico con varias capas de color lleva más mano que un tono sólido.'],
      ['Encapsulados', 'Conchas, piedras o logotipos agregan resina y horas de colocación.'],
      ['Preparación', 'Entre más liso y brillante el acabado, más pareja tiene que quedar la base.'],
      ['Forma del espacio', 'Gradas, columnas y muchos bordes toman más tiempo que un salón rectangular.'],
    ],
  },
  steps: { heading: 'Del boceto al piso terminado', items: STEPS },
  brief: {
    heading: 'Para cotizar tu diseño',
    sub: 'Entre más claro el gusto, mejor sale la muestra.',
    items: [
      'Fotos de acabados que te gusten y también de los que no',
      'Los colores de paredes y muebles del espacio',
      'Los metros cuadrados aproximados',
      'Fotos del piso actual y de la luz que entra',
      'El cantón donde se instala',
    ],
  },
  faqs: [
    { question: '¿Qué son los pisos epóxicos 3D?', answer: 'Son pisos de resina con pigmentos metálicos que dan sensación de profundidad. Algunos llevan una imagen impresa bajo la resina transparente, pero lo que más se instala en casas y comercios es el metálico, porque el efecto se logra sin foto y no pasa de moda.' },
    { question: '¿Qué es un piso escarchado?', answer: 'Es un piso epóxico con partículas brillantes dentro de la resina, también llamado sparkle. Se puede hacer con destellos plateados o dorados; el más conocido es el de fondo negro.' },
    { question: '¿El piso queda igual a la foto?', answer: 'Queda en la misma línea de color y efecto, no idéntico. La resina se mueve sola mientras se asienta y eso hace único cada piso. Por eso se aprueba una muestra de color antes de instalar.' },
    { question: '¿Cuánto cuesta un piso epóxico con diseño?', answer: PRICE_ANSWER },
    { question: '¿Se puede poner un logotipo o un dibujo?', answer: 'Sí. Se puede encapsular un logotipo o combinar dos colores con una línea definida. Mandanos el archivo y las medidas para decirte cómo se vería mejor.' },
    { question: '¿Los colores se ponen amarillos con el sol?', answer: 'La resina epóxica sin protección sí cambia de tono con el sol directo. Se reduce mucho con una capa final de poliuretano o poliaspártico con resistencia a los rayos ultravioleta, sobre todo en terrazas y junto a ventanales.' },
  ],
  related: {
    heading: 'Seguí explorando',
    items: [
      { label: 'Pisos epóxicos premium', href: '/pisos-epoxicos-premium', note: 'Para proyectos de alta gama' },
      { label: 'Pisos epóxicos para casas', href: '/pisos-epoxicos-residenciales', note: 'Qué acabado va en cada cuarto' },
      { label: 'Diseños y tendencias', href: '/guias/disenos-pisos-epoxicos-tendencias', note: 'Ideas por ambiente' },
      { label: 'Porcelanato y granito líquido', href: '/resina-epoxica-para-pisos', note: 'Nombres, precios y calculadora' },
      { label: 'Tipos de resina epóxica', href: '/guias/tipos-de-resina-epoxica', note: 'Cuál sirve para cada uso' },
      { label: 'Mesas río', href: '/mesas-de-resina-epoxica', note: 'La misma resina, en madera' },
    ],
  },
  final: { lead: '¿Ya tenés', main: 'el diseño en la cabeza?', sub: 'Mandanos una foto de referencia y los metros. Te decimos si se puede lograr y cómo se vería en tu espacio.' },
};

export const premiumEs: LandingCopy = {
  title: 'Pisos epóxicos premium y exclusivos en Costa Rica',
  description:
    'Pisos epóxicos premium para residencias de alta gama, hoteles, showrooms y restaurantes en Costa Rica. Color a la medida, muestra previa y sistema de 5 mm.',
  keywords:
    'pisos epóxicos premium, pisos epóxicos exclusivos, pisos epóxicos de lujo Costa Rica, pisos de resina elegantes, pisos de lujo para residencias, pisos para hoteles y showrooms, pisos para arquitectos',
  serviceType: 'Instalación de pisos epóxicos premium',
  crumb: 'Premium',
  parent: PARENT,
  eyebrow: 'Residencias, hoteles y showrooms · Todo Costa Rica',
  h1Main: 'Pisos epóxicos premium',
  h1Lead: 'exclusivos para proyectos que cuidan el detalle',
  lede: 'Un piso de resina hecho para un solo lugar: el color se iguala al proyecto, el diseño se conversa con quien lo firma y nada se aplica hasta aprobar la muestra.',
  heroAlt: 'Piso epóxico premium negro brillante con vetas doradas en la entrada de una residencia',
  waMessage: 'Hola SobrePoxi, quiero cotizar un piso epóxico premium para un proyecto',
  facts: [['A la medida', 'color y diseño del proyecto'], ['Muestra previa', 'aprobada antes de instalar'], THICKNESS_FACT, PRICE_FACT],
  intro: {
    heading: '¿Qué hace premium a un piso epóxico?',
    paragraphs: [
      'No es solo el brillo. Un piso de alta gama se reconoce en los bordes, en cómo termina contra una grada o un ventanal y en que se ve igual de bien con luz de día y de noche. Eso se decide antes de abrir el primer balde de resina.',
      'También está en lo que no se ve. En el mercado es común encontrar sistemas de 1,5 a 2 mm; nuestro estándar es de 5 mm. Ese material de más es el que sostiene el acabado cuando el espacio se usa de verdad.',
    ],
  },
  options: {
    heading: 'Dónde se instala un piso de este nivel',
    sub: 'Cuatro escenarios donde el piso es parte del diseño y no un fondo.',
    items: [
      { name: 'Residencias de alta gama', text: 'Entradas, salas de doble altura y cuartos principales, con el mismo piso corriendo de un ambiente a otro.', image: IMG.blackGold, alt: 'Entrada de residencia con piso epóxico negro espejo y vetas doradas', href: '/product/black-mirror-epoxy-floor' },
      { name: 'Hoteles y lobbies', text: 'Una superficie sin juntas que se limpia rápido entre un grupo de huéspedes y el siguiente.', image: IMG.livingMarble, alt: 'Área social con piso epóxico efecto mármol de alto brillo' },
      { name: 'Showrooms y tiendas', text: 'El reflejo multiplica la iluminación y el producto se vuelve protagonista.', image: IMG.sparkleHall, alt: 'Piso epóxico negro con destellos para showroom', href: '/product/black-sparkle-epoxy-floor' },
      { name: 'Restaurantes y bares', text: 'Un color de autor que los clientes recuerdan, con textura donde hay riesgo de agua.', image: IMG.magma, alt: 'Piso epóxico rojo magma para restaurante o bar', href: '/product/piso-epoxico-rojo-magma' },
    ],
  },
  table: {
    heading: 'Decisiones que conviene cerrar antes de empezar',
    sub: 'La lista que usamos con dueños de casa, arquitectos e interioristas.',
    columns: ['Decisión', 'Por qué importa', 'Cuándo se define'],
    rows: [
      ['Color y tono', 'La luz natural y la artificial cambian la resina', 'Con la muestra, vista en el sitio'],
      ['Dirección de las vetas', 'Guía la mirada y puede ampliar o acortar el espacio', 'Sobre el plano, antes de aplicar'],
      ['Transiciones', 'Gradas, puertas y cambios de material se resuelven con anticipación', 'En la visita técnica'],
      ['Nivel de brillo', 'Espejo, satinado o con textura según el uso', 'Con la muestra'],
      ['Orden de la obra', 'El piso entra cuando ya no hay polvo ni pintura pendiente', 'Con el encargado del proyecto'],
    ],
  },
  pricing: {
    heading: '¿Cuánto cuesta un piso epóxico premium?',
    sub: PRICE_ANSWER,
    items: [
      ['Complejidad del diseño', 'Varias capas de color, encapsulados o cambios de tono entre ambientes.'],
      ['Exigencia de la base', 'Un acabado espejo pide una nivelación más fina que uno con textura.'],
      ['Detalles de borde', 'Gradas, zócalos y encuentros con vidrio o madera.'],
      ['Coordinación', 'Horarios, accesos y etapas cuando hay otros contratistas en la obra.'],
    ],
  },
  steps: { heading: 'Cómo trabajamos un proyecto', items: STEPS },
  brief: {
    heading: 'Si sos arquitecto o diseñador',
    sub: 'Mandanos lo que tengás; trabajamos con tu especificación.',
    items: [
      'Plano o medidas del área a intervenir',
      'Paleta de materiales y referencias visuales',
      'Fecha en que el espacio queda libre de otros oficios',
      'Uso previsto: residencia, hotel, comercio o restaurante',
      'Si necesitás muestras para presentar al cliente',
    ],
  },
  faqs: [
    { question: '¿Cuál es la diferencia entre un piso epóxico premium y uno corriente?', answer: 'El espesor, la preparación y el nivel de detalle. Trabajamos un sistema estándar de 5 mm, igualamos el color al proyecto y se aprueba una muestra antes de aplicar. En un piso corriente es común ver 1,5 a 2 mm y un catálogo cerrado de colores.' },
    { question: '¿Pueden igualar un color específico?', answer: 'Sí. Con la referencia del color se prepara una muestra para verla en el sitio, porque la luz de cada lugar cambia cómo se percibe la resina.' },
    { question: '¿Trabajan con arquitectos e interioristas?', answer: 'Sí. Coordinamos muestras para el cliente, apoyo técnico durante la obra y el momento de entrada según el avance de los demás oficios.' },
    { question: '¿Cuánto cuesta un piso epóxico de lujo en Costa Rica?', answer: PRICE_ANSWER },
    { question: '¿Un piso tan brillante se mantiene fácil?', answer: 'Se limpia con agua y jabón neutro. Los tonos oscuros y espejo muestran más el polvo y las rayas finas; si el espacio tiene mucho paso, un satinado o un tono medio envejece mejor.' },
    { question: '¿Hacen muebles que combinen con el piso?', answer: 'Sí. Fabricamos mesas, barras y consolas de madera con resina, y el color se puede coordinar con el del piso.' },
  ],
  related: {
    heading: 'Seguí explorando',
    items: [
      { label: 'Pisos epóxicos decorativos', href: '/pisos-epoxicos-decorativos', note: 'Todos los efectos comparados' },
      { label: 'Muebles de alta gama', href: '/luxury-furniture', note: 'Madera y resina a la medida' },
      { label: 'Mesas de resina epóxica', href: '/mesas-de-resina-epoxica', note: 'Mesas río y comedores' },
      { label: 'Pisos epóxicos en Guanacaste', href: '/pisos-epoxicos-guanacaste', note: 'Casas de playa y hoteles' },
      { label: 'Instalación de pisos epóxicos', href: '/epoxy-floors', note: 'El servicio completo' },
      { label: 'Precios 2026', href: '/guias/precios-pisos-epoxicos-costa-rica', note: 'Qué incluye el metro cuadrado' },
    ],
  },
  final: { lead: 'Contanos', main: 'cómo es el proyecto', sub: 'Mandanos plano, fotos o una idea suelta. Empezamos por la muestra.' },
};

export const industrialEs: LandingCopy = {
  title: 'Pisos epóxicos industriales para bodegas en Costa Rica',
  description:
    'Instalación de pisos epóxicos industriales en Costa Rica para bodegas, plantas de alimentos, talleres y comercios. Por etapas para no detener la operación.',
  keywords:
    'pisos epóxicos industriales, pisos industriales Costa Rica, piso epóxico para bodega, piso epóxico para taller mecánico, pisos para plantas de alimentos, pisos para cocinas industriales, piso epóxico comercial, demarcación de bodegas',
  serviceType: 'Instalación de pisos epóxicos industriales',
  crumb: 'Industriales',
  parent: PARENT,
  eyebrow: 'Bodegas · Plantas · Talleres · Comercios',
  h1Main: 'Pisos epóxicos industriales',
  h1Lead: 'para operaciones que no pueden parar',
  lede: 'Superficies continuas para montacargas, derrames, lavado constante y mucho tránsito. Instalamos por secciones, de noche o en fin de semana, según cómo trabaje tu operación.',
  heroAlt: 'Bodega con piso epóxico industrial gris, estanterías y líneas amarillas de demarcación',
  waMessage: 'Hola SobrePoxi, quiero cotizar un piso epóxico industrial',
  facts: [PRICE_FACT, THICKNESS_FACT, ['Por etapas', 'para no detener la operación'], ['Demarcación', 'de carriles y zonas de seguridad']],
  intro: {
    heading: '¿Cuándo conviene un piso epóxico industrial?',
    paragraphs: [
      'Cuando el concreto suelta polvo, absorbe aceite, se mancha o cuesta limpiarlo. El sistema epóxico sella la losa y la deja en una sola superficie: menos polvo sobre el producto, limpieza más rápida y zonas de tránsito marcadas en el mismo piso.',
      'No todas las bodegas necesitan lo mismo. Un pasillo donde pasan carretillas hidráulicas no se especifica igual que un cuarto de lavado o un taller con solventes. Por eso el espesor, la textura y la capa final se definen después de ver la losa y entender qué pasa encima todos los días.',
    ],
  },
  options: {
    heading: 'Soluciones por tipo de operación',
    sub: 'Lo que cambia de un piso a otro es el uso, no solo el color.',
    items: [
      { name: 'Bodegas y centros de distribución', text: 'Superficie resistente a la abrasión de llantas, con carriles y zonas de carga demarcadas.', image: IMG.warehouse, alt: 'Piso epóxico industrial en bodega con estanterías y demarcación amarilla' },
      { name: 'Plantas de alimentos y cocinas', text: 'Sin juntas donde se acumulen residuos, lavable y con textura para trabajar en húmedo.', image: IMG.foodPlant, alt: 'Piso epóxico gris continuo con canal de desagüe de acero en planta de alimentos' },
      { name: 'Talleres mecánicos', text: 'Resiste aceite y combustible. Los derrames quedan sobre el piso y no en la losa; los productos fuertes se limpian pronto.', image: IMG.industrial, alt: 'Piso epóxico industrial oscuro y brillante en una nave con estanterías' },
      { name: 'Fábricas y manufactura', text: 'Refuerzo con cuarzo donde hay impacto de herramientas o maquinaria pesada.', image: IMG.distribution, alt: 'Nave industrial con piso epóxico de alto tránsito' },
      { name: 'Oficinas, clínicas y tiendas', text: 'Color sólido autonivelante: imagen limpia y mantenimiento sencillo.', image: IMG.solid, alt: 'Piso epóxico autonivelante para oficinas y clínicas', href: '/guias/pisos-epoxicos-para-negocios' },
      { name: 'Gimnasios y parqueos', text: 'Escamas con textura antideslizante que disimulan el uso diario.', image: IMG.flakes, alt: 'Piso epóxico con escamas para parqueos y gimnasios' },
    ],
  },
  table: {
    heading: 'Qué se especifica según el uso',
    sub: 'Las preguntas que resolvemos en la evaluación de tu planta.',
    columns: ['Uso', 'Principal exigencia', 'Qué se define en la visita'],
    rows: [
      ['Tránsito de montacargas', 'Abrasión y carga puntual', 'Espesor, refuerzo con cuarzo y estado de las juntas'],
      ['Lavado con agua y químicos', 'Permeabilidad y resbalones', 'Pendientes, textura y remates contra la pared'],
      ['Derrames de aceite o solventes', 'Ataque químico', 'Tipo de capa final según los productos que se usan'],
      ['Bodega seca', 'Polvo y orden', 'Color, demarcación y brillo para mejorar la luz'],
      ['Área de clientes', 'Imagen', 'Acabado decorativo y horario de instalación'],
    ],
  },
  pricing: {
    heading: '¿Cuánto cuesta un piso epóxico industrial?',
    sub: PRICE_ANSWER,
    items: [
      ['Estado de la losa', 'Grietas, juntas abiertas y zonas flojas se reparan antes de aplicar.'],
      ['Exigencia del uso', 'El tránsito pesado y los químicos pueden pedir más espesor o una capa final distinta.'],
      ['Horario', 'Trabajar de noche, por secciones o en fin de semana cambia la logística.'],
      ['Demarcación', 'Carriles, códigos de color y zonas de seguridad se cotizan con el piso.'],
    ],
  },
  cases: {
    heading: 'Proyectos industriales',
    sub: 'Dos referencias de escala para dimensionar tu proyecto.',
    items: [
      { tag: '1.200 m²', name: 'Planta de producción de alimentos, Coyol de Alajuela', text: 'Cambio de un piso deteriorado por una superficie continua, lavable y sin juntas, sin detener la operación.' },
      { tag: '800 m²', name: 'Centro de distribución, Zona Franca Metropolitana', text: 'Piso de alto tránsito con carriles de montacargas, zonas de carga y demarcación de seguridad, instalado en fin de semana.' },
    ],
  },
  steps: {
    heading: 'Cómo se instala sin detener la operación',
    items: [
      ['Evaluación en sitio', 'Revisamos humedad, juntas, resistencia de la losa, productos que se usan y horarios. Si la visita tiene costo, se conversa al coordinarla.'],
      ['Plan por etapas', 'Dividimos el área para que siempre quede espacio operando: por naves, por turnos o en fin de semana.'],
      ['Preparación y aplicación', 'Esmerilado o granallado, reparación de juntas, imprimante, capas de resina y refuerzo donde haga falta.'],
      ['Demarcación y entrega', 'Capa final, carriles y señalización. Paso peatonal a las 24 horas; tránsito pesado cuando el sistema termina de curar.'],
    ],
  },
  brief: {
    heading: 'Datos para cotizar tu bodega o planta',
    sub: 'Con esto llegamos a la visita con una propuesta avanzada.',
    items: [
      'Metros cuadrados y fotos de la losa',
      'Qué circula encima: personas, carretillas o montacargas',
      'Productos que se derraman o con los que se lava',
      'Horarios en que se puede cerrar cada zona',
      'Requisitos de auditoría o de la zona franca, si los hay',
    ],
  },
  faqs: [
    { question: '¿Cuánto cuesta un piso epóxico industrial en Costa Rica?', answer: PRICE_ANSWER },
    { question: '¿Pueden instalar sin parar la operación?', answer: 'Sí, trabajando por secciones, en turnos nocturnos o en fines de semana. En la evaluación se arma el plan por etapas para que siempre quede un área funcionando.' },
    { question: '¿Aguanta montacargas?', answer: 'Sí, si se especifica para eso. Lo que más pesa es el estado de la losa, el espesor del sistema y el tipo de llanta. Por eso el tránsito se revisa en la visita antes de definir el sistema.' },
    { question: '¿Sirve para plantas que trabajan con HACCP?', answer: 'Sí. HACCP es el sistema de control de la planta, no un sello que se le pone al piso. Lo que el piso aporta es una superficie continua, lavable y sin juntas donde se acumulen residuos. Si tu auditoría pide fichas técnicas de los materiales, pedilas con la cotización.' },
    { question: '¿Qué pasa si el concreto está muy dañado?', answer: 'Se repara primero: grietas, juntas deterioradas, huecos y desniveles. Si la losa tiene un problema de humedad o de estructura, te lo decimos antes de cotizar la resina.' },
    { question: '¿Cuánto dura un piso epóxico industrial?', answer: 'Depende del tránsito y la limpieza. Un sistema bien preparado y especificado para su uso dura entre 15 y 20 años; las zonas de mayor desgaste se pueden recubrir de nuevo sin cambiar todo el piso.' },
    { question: '¿Trabajan en zonas francas y fuera de San José?', answer: 'Sí, trabajamos en todo el país. Contanos qué permisos o inducciones pide el parque industrial para incluirlos en el plan.' },
  ],
  related: {
    heading: 'Seguí explorando',
    items: [
      { label: 'Pisos epóxicos para negocios', href: '/guias/pisos-epoxicos-para-negocios', note: 'Restaurantes, tiendas y oficinas' },
      { label: 'Precio por metro cuadrado', href: '/guias/costo-piso-epoxico-metro-cuadrado', note: 'Material, mano de obra y preparación' },
      { label: 'Tipos de resina epóxica', href: '/guias/tipos-de-resina-epoxica', note: 'Qué sistema va en cada uso' },
      { label: 'Mantenimiento', href: '/guias/mantenimiento-pisos-epoxicos', note: 'Para que dure lo que tiene que durar' },
      { label: 'Pisos epóxicos en Alajuela', href: '/pisos-epoxicos-alajuela', note: 'Coyol y zonas francas' },
      { label: 'Pisos epóxicos en Heredia', href: '/pisos-epoxicos-heredia', note: 'Parques industriales' },
    ],
  },
  final: { lead: 'Coordinemos', main: 'la evaluación de tu planta', sub: 'Mandanos metros, fotos de la losa y horario de operación. Volvemos con un plan por etapas.' },
};
