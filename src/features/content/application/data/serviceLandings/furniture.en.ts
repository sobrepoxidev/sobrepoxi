// Table and furniture landings, English copy. Owner rule: furniture carries no
// public price, every piece is quoted to measure. Sizes come from the catalogue
// and from the "Measure your space" guide (90 cm around, 75 cm high, 60 cm each).
import { LANDING_IMAGES as IMG } from './images';
import type { LandingCopy } from './types';

const STEPS: [string, string][] = [
  ['Idea and measurements', 'You tell us where it goes, how many people will use it and which colors you like. With that we define size, wood and base.'],
  ['Choosing the wood', 'The slabs are picked for their grain and natural edge. This is where the shape of the river is decided.'],
  ['Mold and resin', 'We build a mold to size, set the wood in place and pour the resin in layers so it comes out even and bubble-free.'],
  ['Sanding, polishing and delivery', 'We level wood and resin, polish, mount the base and arrange delivery according to your area.'],
];

export const tablesEn: LandingCopy = {
  title: 'Epoxy resin and wood tables in Costa Rica: river tables',
  description:
    'Custom wood and epoxy resin tables made in Costa Rica: river tables, dining, coffee and bar tables. Choose wood, color and base. Get a quote by WhatsApp.',
  keywords:
    'epoxy resin tables Costa Rica, wood and resin tables Costa Rica, river tables, river table Costa Rica price, custom epoxy tables, resin dining table, epoxy coffee table, live edge tables Costa Rica',
  serviceType: 'Custom epoxy resin and wood table making',
  crumb: 'Epoxy resin tables',
  parent: { label: 'Wood and resin furniture', href: '/luxury-furniture' },
  eyebrow: 'River tables · Dining · Coffee · Bar',
  h1Main: 'Epoxy resin and wood tables',
  h1Lead: 'river style, made to measure in Costa Rica',
  lede: 'Two live edge slabs with a channel of resin between them. You choose the size, wood, river color and base; the grain does the rest and never repeats.',
  heroAlt: 'Guanacaste wood river table with blue resin and a steel base in a dining room',
  waMessage: 'Hello SobrePoxi, I would like a quote for a resin and wood table',
  facts: [['Made to measure', 'length, width and height'], ['Local woods', 'guanacaste, cenízaro, laurel and more'], ['Your color', 'turquoise, blue, sky blue, black or coral'], ['Made in Costa Rica', 'workshop in Coronado']],
  intro: {
    heading: 'What is a river table?',
    paragraphs: [
      "It is a solid wood table where the center, or one side, is filled with colored epoxy resin. The tree's natural edge draws the shape of the river, so two tables of the same size and color never come out alike.",
      'You can eat on it every day. The surface is smooth and sealed, spills wipe off with a cloth, and it asks for the same care as a good wooden table: trivets for anything from the oven and no dragging rough objects across it.',
    ],
  },
  options: {
    heading: 'Table models you can order',
    sub: 'Sizes are for reference: they are adjusted to your space, and the grain and resin change with every piece.',
    items: [
      { name: 'Pacific dining table · seats 8', text: '240 × 100 cm. Three guanacaste slabs and two rivers, one turquoise and one deep blue.', image: IMG.pacificDining, alt: 'Guanacaste dining table with two blue resin rivers for eight people', href: '/product/double-pacific-reef-table' },
      { name: 'Island dining table · round', text: '130 cm in diameter. A guanacaste island in the center surrounded by blue resin, on a steel pedestal.', image: IMG.islandDining, alt: 'Round blue resin dining table with a guanacaste wood island', href: '/product/island-reef-dining-table' },
      { name: 'Pacific Coast XL', text: '4 × 2 m. A guanacaste and turquoise resin river table for meeting rooms and large homes.', image: IMG.pacificXl, alt: 'Large guanacaste and turquoise resin river table with a geometric steel base', href: '/product/pacific-coast-xl-length-4m-width-2m-1' },
      { name: 'Laguna coffee table', text: '90 cm. A 7 cm thick guanacaste round with a turquoise lagoon, sand and shells.', image: IMG.lagunaCoffee, alt: 'Round wood slice coffee table with turquoise resin', href: '/product/laguna-reef-coffee-table' },
      { name: 'Deep Ocean · oval', text: '2 × 1.5 m. Deep blue resin with a live edge, for a living room or covered terrace.', image: IMG.deepOcean, alt: 'Deep blue oval resin table in a dining room', href: '/product/deep-ocean-m-oval-1' },
      { name: 'Reef bar table', text: '70 cm in diameter and 105 cm high, with a footrest ring and two tall stools.', image: IMG.reefBar, alt: 'High bar table with a wood and turquoise resin top and tall stools', href: '/product/reef-bar-table' },
    ],
  },
  table: {
    heading: 'What table size you need',
    sub: 'Based on 60 cm per person and 90 cm of free space around it to move the chairs. A standard dining table is about 75 cm high.',
    columns: ['People', 'Table size', 'Minimum room size'],
    rows: [
      ['4', '120 – 140 × 80 cm (47 – 55 × 31 in)', '3.2 × 2.6 m (10.5 × 8.5 ft)'],
      ['4 to 6, round', '130 cm diameter (51 in)', '3.1 × 3.1 m (10.2 × 10.2 ft)'],
      ['6', '180 × 90 cm (71 × 35 in)', '3.6 × 2.7 m (11.8 × 8.9 ft)'],
      ['8', '240 × 100 cm (94 × 39 in)', '4.2 × 2.8 m (13.8 × 9.2 ft)'],
      ['10', '300 × 100 cm (118 × 39 in)', '4.8 × 2.8 m (15.7 × 9.2 ft)'],
    ],
  },
  pricing: {
    heading: 'How much does a resin and wood table cost?',
    sub: 'Each table is quoted to measure, because no two are the same. These are the things that move the price most, so you know where to adjust if you have a set budget.',
    items: [
      ['Size', 'Longer and thicker means more wood, more resin and more hours of sanding.'],
      ['River width', 'Resin weighs heavily in the cost. A narrow river lowers the price and looks just as good.'],
      ['Wood', 'It depends on the species, the thickness and how special the grain of the slab is.'],
      ['Base', 'Simple steel legs cost less than a pedestal or a sculptural base.'],
      ['Effects and embedded objects', 'One even color takes less work than several layers, sea foam or shells.'],
    ],
  },
  cases: {
    heading: 'Two pieces from our workshop',
    sub: 'Work we made ourselves, with the process in photos and video.',
    items: [
      {
        tag: 'A single slab',
        name: 'Waterfall Desk',
        text: '130 × 60 cm. The natural hollow in the wood became a waterfall that drops into a blue pool, with a crab on its edge. At the other end there is a sand cove.',
        photo: { src: IMG.waterfallDesk, alt: 'Single solid wood slab desk with a foam waterfall and a blue resin pool' },
        href: '/product/waterfall-cove-slab-table',
      },
      {
        tag: 'Real sand and shells',
        name: 'Beach Table',
        text: '2 × 1 m. Deep blue sea fading into turquoise, foam waves and a real sand shore with shells and a starfish.',
        photo: { src: IMG.beachTable, alt: 'Beach-style epoxy resin table with white foam waves, a sand shore and a small island' },
        href: '/product/beach-shore-resin-table',
      },
    ],
  },
  steps: { heading: 'How we make your table', items: STEPS },
  brief: {
    heading: 'Send us this and we will quote it',
    sub: 'A photo of the space is worth more than a long description.',
    items: [
      'Length and width of the room, or the table size if you already know it',
      'How many people will sit at it',
      'The model or photo you liked most',
      'Resin color and whether you prefer light or dark wood',
      'Your canton, to arrange delivery',
    ],
  },
  faqs: [
    { question: 'How much does a river table cost in Costa Rica?', answer: 'It is quoted to measure based on size, wood, river width and base. Send us the measurements and a photo of the space by WhatsApp and we will give you a quote for your table.' },
    { question: 'What wood do you use?', answer: 'Costa Rican woods such as guanacaste, cenízaro, laurel and roble sabana. Guanacaste is the most requested for river tables, for its wide slabs and strong grain.' },
    { question: 'Can it take heat and liquids?', answer: 'Liquids wipe off with a damp cloth. Direct heat can mark the resin, so pots and serving dishes go on a trivet, as on any fine wooden table.' },
    { question: 'Does the resin turn yellow?', answer: 'With direct sun every day, any resin changes tone over the years. Under a roof and with a protective finish it holds up much better. If it is going on a terrace, tell us how much sun it gets.' },
    { question: 'How long does it take to make?', answer: 'It depends on size and design, and is confirmed in the quote. The resin is poured in layers and has to cure before sanding, so it is not a piece made overnight.' },
    { question: 'Can you make a table with my own wood?', answer: 'Send us photos and measurements of the slab. We have to check that it is dry and sound, because damp wood moves and can separate from the resin.' },
    { question: 'Do you deliver outside San José?', answer: 'Yes, we arrange delivery according to your area. Large tables need special packing, and doors and stairs should be checked in advance.' },
  ],
  related: {
    heading: 'Keep exploring',
    items: [
      { label: 'Wood and resin furniture', href: '/luxury-furniture', note: 'Bar counters, desks, consoles and more' },
      { label: 'What a river table is', href: '/guias/que-es-mesa-rio', note: 'Natural-edge wood and resin' },
      { label: 'How to choose your river table', href: '/guias/escoger-su-mesa', note: 'Size, wood and color' },
      { label: 'Measure your space', href: '/guias/mida-su-espacio', note: 'Three measurements before you order' },
      { label: 'How a river table is born', href: '/guias/asi-nace', note: 'The process step by step' },
      { label: 'Luxury epoxy floors', href: '/pisos-epoxicos-premium', note: 'To pair floor and table' },
    ],
  },
  final: { lead: 'How do you picture', main: 'your table?', sub: 'Send us the size and a color. We reply with options for wood, base and price.' },
};

export const furnitureEn: LandingCopy = {
  title: 'High-end wood and epoxy resin furniture in Costa Rica',
  description:
    'Custom epoxy resin and wood furniture in Costa Rica: bar counters, desks, kitchen islands, consoles, headboards and river tables. Quote by WhatsApp.',
  keywords:
    'epoxy resin furniture Costa Rica, wood and resin furniture, high-end furniture Costa Rica, custom furniture Costa Rica, resin wood desk, epoxy breakfast bar, wood and resin bar counter, resin kitchen island',
  serviceType: 'Custom wood and epoxy resin furniture making',
  crumb: 'Wood and resin furniture',
  eyebrow: 'Made to measure in Costa Rica',
  h1Main: 'Wood and epoxy resin furniture',
  h1Lead: 'high-end, for homes, hotels and offices',
  lede: 'Bar counters, desks, kitchen islands, consoles, headboards and tables in solid wood with resin. Each is designed for a specific space and made one at a time.',
  heroAlt: 'Dining room with a solid wood and blue resin table on a steel base',
  waMessage: 'Hello SobrePoxi, I would like a quote for a piece of wood and resin furniture',
  facts: [['Made to measure', 'each piece for its space'], ['Solid wood', 'with its natural edge'], ['Steel or wood base', 'depending on the design'], ['Made in Costa Rica', 'workshop in Coronado']],
  intro: {
    heading: 'Furniture that does not come from a catalog',
    paragraphs: [
      'Solid wood comes with cracks, knots and irregular edges that mass-produced furniture throws out. Here it is the other way around: resin fills those gaps with color and turns the flaw into the center of the piece.',
      'We work with homeowners, restaurants, hotels and designers who already know which space they want to furnish. We start with a measurement and an idea, and end with a piece that fits to the centimeter.',
    ],
  },
  options: {
    heading: 'What furniture we make',
    sub: 'These designs are made to order. Size, wood and color are adjusted to your project.',
    items: [
      { name: 'River tables and dining tables', text: 'For four, eight or more people, round, oval or rectangular.', image: IMG.furnitureBanner, alt: 'Wood and blue resin river dining table', href: '/mesas-de-resina-epoxica' },
      { name: 'Bar counters and breakfast bars', text: 'Río Celeste bar: 2.8 m of live edge cenízaro with a sky blue resin river.', image: IMG.rioCelesteBar, alt: 'Cenízaro wood bar counter with a sky blue resin river', href: '/product/rio-celeste-bar-counter' },
      { name: 'Kitchen islands and countertops', text: 'Papagayo island: a 220 × 90 cm top with resin in sea tones.', image: IMG.papagayoIsland, alt: 'Kitchen island with a blue and turquoise epoxy resin countertop', href: '/product/papagayo-river-kitchen-island' },
      { name: 'Desks', text: 'Arenal desk: 150 × 70 cm in laurel with black resin and magma red veins.', image: IMG.arenalDesk, alt: 'Laurel wood desk with a black and red resin river', href: '/product/arenal-lava-desk' },
      { name: 'Consoles and entryways', text: 'Sunset console: 160 × 40 cm in reddish wood with coral resin and a steel base.', image: IMG.sunsetConsole, alt: 'Reddish wood console table with coral resin', href: '/product/sunset-reef-console-table' },
      { name: 'Bed headboards', text: 'Surf headboard: cenízaro planks crossed by a band of blue resin.', image: IMG.headboard, alt: 'Cenízaro bed headboard with a band of blue resin', href: '/product/surf-reef-bed-headboard' },
      { name: 'Bathroom vanity tops', text: 'Solid guanacaste with resin, ready for a countertop basin.', image: IMG.vanity, alt: 'Guanacaste and blue resin bathroom vanity top', href: '/product/river-bathroom-vanity-top' },
      { name: 'Benches and shelves', text: 'Pieces for porches, hallways and walls that need an accent.', image: IMG.bench, alt: 'Roble sabana log bench with cracks filled with aqua green resin', href: '/product/mangrove-river-bench' },
    ],
  },
  table: {
    heading: 'Woods for resin furniture',
    sub: 'The wood sets the character of the piece. These are some of the ones we work with.',
    columns: ['Wood', 'How it looks', 'Where it shines'],
    rows: [
      ['Guanacaste', 'Warm brown, wide grain and large slabs', 'River tables, dining and coffee tables'],
      ['Cenízaro', 'Dark brown with strong contrast', 'Bar counters and headboards'],
      ['Laurel', 'Light to dark brown, with fine lines', 'Desks and shelves'],
      ['Roble sabana', 'Light, sand toned', 'Benches and bright rooms'],
    ],
  },
  pricing: {
    heading: 'How much does wood and resin furniture cost?',
    sub: 'Each piece is quoted to measure. With the dimensions and a reference we give you a price for your piece; these are the factors that define it.',
    items: [
      ['Size and thickness', 'They define how much wood and resin the piece takes.'],
      ['Species and slab', 'A wide, sound slab with good grain costs more than a common one.'],
      ['Structure', 'Steel bases, hidden hardware or kitchen cabinets are added to the top.'],
      ['Commercial use', 'A restaurant bar needs a different strength than an entryway console.'],
    ],
  },
  steps: { heading: 'From idea to delivery', items: STEPS },
  brief: {
    heading: 'To quote your furniture',
    sub: 'You do not need drawings. This is enough to get started.',
    items: [
      'What piece you need and where it goes',
      'Available length, width and height',
      'A photo of the space and one of something you like',
      'Use: home, office, hotel or restaurant',
      'The delivery canton',
    ],
  },
  faqs: [
    { question: 'Do you make custom furniture?', answer: 'Yes, all of it. The models on the site are a starting point: size, wood, resin color and base change to suit your space.' },
    { question: 'How much does epoxy resin furniture cost?', answer: 'It depends on size, wood, amount of resin and base, and is quoted to measure. Send us the dimensions and a reference photo by WhatsApp and we will give you a price.' },
    { question: 'Do you make kitchen countertops and breakfast bars in resin?', answer: 'Yes. They can be resin with a design or wood with resin. In the kitchen you should use a cutting board and trivets for hot items.' },
    { question: 'Do you work for hotels, restaurants and offices?', answer: 'Yes. We make bar counters, tables, reception desks and meeting tables. Tell us how many pieces you need and your opening date so we can plan production.' },
    { question: 'How do you care for them?', answer: 'A damp cloth and mild soap. Avoid abrasive sponges, solvent-based products and direct sun all day.' },
    { question: 'Do you sell just the bases or legs?', answer: 'Yes, we have steel bases and legs for wood or resin tables, and they can be adapted to your tabletop.' },
    { question: 'Can I see the work before ordering?', answer: 'Message us on WhatsApp and we will arrange a visit to the workshop in Coronado to see woods and colors.' },
  ],
  related: {
    heading: 'Keep exploring',
    items: [
      { label: 'Epoxy resin tables', href: '/mesas-de-resina-epoxica', note: 'River, dining and coffee tables' },
      { label: 'Full catalog', href: '/products', note: 'All pieces and finishes' },
      { label: 'Resin furniture guide', href: '/guias/epoxy-resin-furniture-guide', note: 'River tables, art and unique designs' },
      { label: 'What we can make', href: '/guias/que-podemos-hacer', note: 'Made-to-order furniture' },
      { label: 'Resin is art', href: '/guias/la-resina-es-arte', note: 'Color and encapsulated objects' },
      { label: 'Luxury epoxy floors', href: '/pisos-epoxicos-premium', note: 'The floor that goes with the furniture' },
    ],
  },
  final: { lead: 'Tell us', main: 'which space you want to furnish', sub: 'With a measurement and a photo we start designing your piece.' },
};
