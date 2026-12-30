// Floor landings, English copy. Owner rules that every line here respects:
// one price reference (₡75,000 – ₡96,100 per m², 5 mm, VAT included), never
// multiplied by the area, never in dollars, and the exact total comes from the
// site visit, which may have a cost.
import { LANDING_IMAGES as IMG } from './images';
import type { LandingCopy } from './types';

const PARENT = { label: 'Epoxy floors', href: '/epoxy-floors' };

const PRICE_FACT: [string, string] = ['₡75,000 – ₡96,100', 'per m² installed, VAT included'];
const THICKNESS_FACT: [string, string] = ['5 mm', 'standard system thickness'];

const PRICE_ANSWER =
  'The guide price is ₡75,000 to ₡96,100 per m² installed, VAT included, with the standard 5 mm system. Do not multiply that range by your area: the site visit confirms the exact total after checking moisture, levelness, access and the condition of the current floor.';

const STEPS: [string, string][] = [
  ['Site visit', 'We measure the area and check moisture, levelness, cracks and access. That is when the system, the thickness and the exact total are defined. If the visit has a cost, we tell you when we schedule it.'],
  ['Concrete preparation', 'Mechanical grinding with dust extraction, crack repair and surface profiling. This step decides whether the floor bonds well and stays down.'],
  ['Applied in layers', 'Primer, resin base coat and the finish you chose: metallic, marble, flakes, solid color or industrial.'],
  ['Sealing and handover', 'A protective polyurethane or polyaspartic coat. You can walk on it after 24 hours and use it fully after 5 to 7 days.'],
];

export const residentialEn: LandingCopy = {
  title: 'Residential epoxy floors in Costa Rica: home and garage',
  description:
    'Epoxy floors for living rooms, kitchens, bathrooms, terraces and garages in Costa Rica. ₡75,000 – ₡96,100 per m² installed, VAT included. Quote by WhatsApp.',
  keywords:
    'residential epoxy floors Costa Rica, epoxy flooring for homes, home epoxy floor Costa Rica, interior epoxy floors, garage floor Costa Rica, bathroom epoxy floor, kitchen epoxy floor',
  serviceType: 'Residential epoxy floor installation',
  crumb: 'Residential',
  parent: PARENT,
  eyebrow: 'Houses and apartments · All of Costa Rica',
  h1Main: 'Residential epoxy floors',
  h1Lead: 'for the whole house, from the garage to the living room',
  lede: 'A continuous floor with no joints to trap dirt, cleaned with water and mild soap. We install it in living rooms, kitchens, bathrooms, bedrooms, terraces and garages, often without removing the floor you already have.',
  heroAlt: 'Living room with a white marble effect epoxy floor with gray and gold veins',
  waMessage: 'Hello SobrePoxi, I would like a quote for an epoxy floor for my home',
  facts: [PRICE_FACT, THICKNESS_FACT, ['24 hours', 'until you can walk on it'], ['No joints', 'one continuous surface']],
  intro: {
    heading: 'Is an epoxy floor worth it in a house?',
    paragraphs: [
      'It is worth it when you want a one-piece floor that is easy to clean, with a finish you cannot get from ceramic tile. It also makes sense when your current floor looks bad but is solid: if the tile is well bonded and no moisture is rising through it, the resin can go on top and you skip demolition and hauling rubble.',
      'It is not always the best option. If the concrete has active moisture or the tiles sound hollow, that has to be solved first. And if you want a floor that hides even fine scratches, a light color or flakes are far more forgiving than a black mirror finish. We talk this through at the visit, before you spend a single colón.',
    ],
  },
  options: {
    heading: 'Epoxy floors room by room',
    sub: 'Each space asks for something different. These finishes work best in a home.',
    items: [
      { name: 'Living and dining room', text: 'Marble or metallic effect: this is where you see the floor in full and where the design shows most.', image: IMG.marbleGray, alt: 'Gray and gold marble effect epoxy floor in the social area of a house', href: '/product/beige-gold-epoxy-floor' },
      { name: 'Bedrooms', text: 'Black sparkle or solid color. With a rug beside the bed it feels warm, and sweeping takes minutes.', image: IMG.bedroom, alt: 'Modern bedroom with a glossy black epoxy floor and a light rug', href: '/product/black-sparkle-epoxy-floor-interiors' },
      { name: 'Garage', text: 'Decorative flakes: textured, they hide dust and stand up to oil, tires and water.', image: IMG.flakes, alt: 'Epoxy floor with decorative flakes, the finish we recommend for garages', href: '/guias/epoxy-flooring-garages' },
      { name: 'Kitchen', text: 'Self-leveling solid color with a non-slip finish. There is no grout to soak up grease.', image: IMG.solid, alt: 'Smooth, seamless self-leveling epoxy floor in a solid color', href: '/guias/modern-epoxy-floors-interiors' },
      { name: 'Hallways and covered garage', text: 'Black with sparkles: it reflects light and makes a narrow space look wider.', image: IMG.sparkleGarage, alt: 'Narrow garage with a black sparkle epoxy floor', href: '/product/black-sparkle-epoxy-floor' },
      { name: 'Terrace and porch', text: 'Resin with a non-slip texture and a protective coat that slows the color change caused by the sun.', image: IMG.terrace, alt: 'Terrace with a sand-colored resin floor with turquoise veins and embedded shells', href: '/product/shell-reef-terrace-floor' },
    ],
  },
  table: {
    heading: 'Which finish to choose for each room',
    sub: 'A quick guide so you arrive at the visit with a clearer idea.',
    columns: ['Room', 'Recommended finish', 'What to watch for'],
    rows: [
      ['Living and dining room', 'Metallic or marble effect', 'Felt pads under chair and sofa legs'],
      ['Kitchen', 'Solid color with non-slip', 'Wipe up grease quickly so it does not get slippery'],
      ['Bathroom', 'Flakes or non-slip additive', 'The slope toward the drain is checked at the visit'],
      ['Bedroom', 'Solid color or sparkle', 'Dark tones show more dust'],
      ['Garage', 'Flakes', 'Wait out the week of curing before bringing in the car'],
      ['Terrace', 'Flakes or textured resin', 'Sun-resistant protective coat'],
    ],
  },
  pricing: {
    heading: 'How much does an epoxy floor for a house cost?',
    sub: PRICE_ANSWER,
    items: [
      ['Condition of the current floor', 'Even concrete is quick to prepare. Cracks, uneven areas or loose tile add work before the resin goes on.'],
      ['Finish', 'A solid color takes less labor than a metallic, where the design is worked by hand.'],
      ['Access and furniture', 'A third-floor apartment or a furnished house needs more logistics than an empty one.'],
      ['Location', 'We work all over the country. Outside the Greater Metropolitan Area, travel expenses are arranged.'],
    ],
  },
  steps: { heading: 'How installation works in an occupied home', items: STEPS },
  brief: {
    heading: 'Send us this and we will guide you in the same chat',
    sub: 'With these details we can give you a serious idea before the visit.',
    items: [
      'The square meters, even if approximate',
      'Two or three photos of the floor as it is today',
      'What is underneath: concrete, ceramic tile, porcelain tile or terrazzo',
      'Your canton and whether someone lives in the house',
      'A photo of a finish you like',
    ],
  },
  faqs: [
    { question: 'How much does a home epoxy floor cost in Costa Rica?', answer: PRICE_ANSWER },
    { question: 'Can you install epoxy over ceramic tile?', answer: 'In most cases yes, as long as the tiles are firm and no moisture is rising. At the visit we tap the tiles to find the hollow ones, because those have to be removed and filled before application.' },
    { question: 'Do I have to move out during installation?', answer: 'Not always. We can work room by room, but a freshly coated area cannot be walked on for 24 hours and the house should stay ventilated. If the whole ground floor is done at once, it is easiest to plan a few days away.' },
    { question: 'How long does installation take?', answer: 'A home of 50 to 100 m² takes 3 to 5 days of work. You can walk on the floor after 24 hours and use it fully after 5 to 7 days.' },
    { question: 'Is it slippery for children or older adults?', answer: 'A very glossy finish can be slippery when wet, just like polished porcelain tile. That is why bathrooms, kitchens, garages and terraces get a non-slip texture.' },
    { question: 'Does it scratch?', answer: 'It holds up well to daily use, but it is not indestructible: dragging heavy furniture or walking with sand on your shoes can leave fine marks. Felt pads on furniture legs and a mat at the entrance solve almost all of it.' },
    { question: 'How do you clean it?', answer: 'A soft broom or mop with water and mild soap. It needs no wax, and there is no grout to scrub.' },
  ],
  related: {
    heading: 'Keep exploring',
    items: [
      { label: 'Decorative epoxy floors', href: '/pisos-epoxicos-decorativos', note: 'Metallic, marble, sparkle and 3D' },
      { label: 'Luxury epoxy floors', href: '/pisos-epoxicos-premium', note: 'High-end homes' },
      { label: 'Modern floors for interiors', href: '/guias/modern-epoxy-floors-interiors', note: 'Ideas for living rooms and kitchens' },
      { label: 'Epoxy flooring for garages', href: '/guias/epoxy-flooring-garages', note: 'Designs, types and benefits' },
      { label: 'Epoxy floor maintenance', href: '/guias/epoxy-floor-maintenance', note: 'How to make it last' },
      { label: 'Resin and wood tables', href: '/mesas-de-resina-epoxica', note: 'To match your new floor' },
    ],
  },
  final: { lead: 'Which room', main: 'do we start with?', sub: 'Send us the square meters and a photo of your current floor. We reply with the finish that suits it and schedule the visit.' },
};

export const decorativeEn: LandingCopy = {
  title: 'Decorative epoxy floors in Costa Rica: metallic and 3D',
  description:
    'Designer epoxy floors in Costa Rica: metallic, marble effect, sparkle, flakes and 3D. ₡75,000 – ₡96,100 per m² installed, VAT included.',
  keywords:
    'decorative epoxy floors Costa Rica, designer epoxy floors, epoxy floor designs, sparkle floor, 3D epoxy floors, metallic epoxy floors, marble effect epoxy floor, liquid marble flooring',
  serviceType: 'Decorative epoxy floor installation',
  crumb: 'Decorative',
  parent: PARENT,
  eyebrow: 'Metallic · Marble · Sparkle · Flakes · 3D',
  h1Main: 'Decorative epoxy floors',
  h1Lead: 'with a design of their own, not a repeating pattern',
  lede: 'Resin is worked as a liquid, so every floor turns out different: the veins, reflections and depth form on site. You choose the effect and colors, and approve a sample before we start.',
  heroAlt: 'Black metallic decorative epoxy floor with gold veins',
  waMessage: 'Hello SobrePoxi, I would like a quote for a decorative epoxy floor',
  facts: [PRICE_FACT, THICKNESS_FACT, ['Sample', 'of the color before installation'], ['One of a kind', 'each floor is worked by hand']],
  intro: {
    heading: 'What is a designer epoxy floor?',
    paragraphs: [
      'It is a resin floor whose finish is created on site with pigments, metallic powder, flakes or sparkles, instead of being printed at a factory. That is why there are no pieces or joints: the design runs from wall to wall.',
      'These floors go by many names. "Liquid marble" and "liquid porcelain" usually mean glossy self-leveling floors; "sparkle" is the one with glitter; and "3D" almost always means metallic, because light gives it depth. They all start from the same resin system.',
    ],
  },
  options: {
    heading: 'Epoxy floor designs',
    sub: 'Eight starting points. Colors can be changed in all of them.',
    items: [
      { name: 'White and gold marble effect', text: 'Light base with gray and gold veins. It brightens a room and goes with almost any furniture.', image: IMG.marbleGold, alt: 'White marble effect decorative epoxy floor with gold veins', href: '/product/beige-gold-epoxy-floor' },
      { name: 'Gray marble effect', text: 'Long gray veins with touches of gold, for social areas and wide hallways.', image: IMG.marbleGray, alt: 'High-gloss gray and gold marble effect decorative epoxy floor' },
      { name: 'Black with gold veins', text: 'Deep black background with fine gold lines. The one that draws the most attention at an entrance.', image: IMG.blackGold, alt: 'Glossy black epoxy floor with gold veins', href: '/product/black-mirror-epoxy-floor' },
      { name: 'Sparkle', text: 'Black with glints that move with the light. It shines in bathrooms, stores and garages.', image: IMG.sparkleHall, alt: 'Black sparkle epoxy floor with glitter', href: '/product/black-sparkle-epoxy-floor' },
      { name: 'Magma', text: 'Deep red with organic veins. A floor people will talk about.', image: IMG.magma, alt: 'Red decorative epoxy floor with a magma effect', href: '/product/piso-epoxico-rojo-magma' },
      { name: 'Beach with embedded shells', text: 'Sand tone, turquoise veins and shells inside the resin, designed for terraces.', image: IMG.terrace, alt: 'Beach style resin floor with shells and turquoise veins', href: '/product/shell-reef-terrace-floor' },
      { name: 'Decorative flakes', text: 'Multicolor particles with texture. The most practical choice where there is water or heavy traffic.', image: IMG.flakes, alt: 'Epoxy floor with multicolor decorative flakes' },
      { name: 'Self-leveling solid color', text: 'A single tone, smooth as a mirror. Minimalist and easy to combine.', image: IMG.solid, alt: 'Solid color epoxy floor with a mirror finish' },
    ],
  },
  table: {
    heading: 'How to compare the finishes',
    sub: 'What you see in the photo and what you live with every day.',
    columns: ['Finish', 'How it looks', 'Where it works best', 'What to keep in mind'],
    rows: [
      ['Metallic or 3D', 'Depth and reflections that change with the light', 'Living rooms, receptions, showrooms', 'The exact pattern cannot be copied from a photo'],
      ['Marble effect', 'Long veins on a light or dark background', 'Social areas and large bathrooms', 'You decide which way the veins run'],
      ['Sparkle', 'Glints on a dark background', 'Stores, bathrooms, garages', 'Dust shows more on black'],
      ['Flakes', 'Multicolor grain', 'Garages, gyms, terraces', 'It has texture, it is not a mirror finish'],
      ['Solid color', 'Smooth and uniform', 'Offices, clinics, kitchens', 'Concrete defects are corrected first'],
    ],
  },
  pricing: {
    heading: 'How much does a decorative epoxy floor cost?',
    sub: PRICE_ANSWER,
    items: [
      ['Design work', 'A metallic with several color layers takes more labor than a solid tone.'],
      ['Embedded objects', 'Shells, stones or logos add resin and hours of placement.'],
      ['Preparation', 'The smoother and glossier the finish, the more even the base has to be.'],
      ['Shape of the space', 'Stairs, columns and many edges take longer than a rectangular room.'],
    ],
  },
  steps: { heading: 'From sketch to finished floor', items: STEPS },
  brief: {
    heading: 'To quote your design',
    sub: 'The clearer your taste, the better the sample turns out.',
    items: [
      'Photos of finishes you like, and also ones you do not',
      'The colors of the walls and furniture in the space',
      'The approximate square meters',
      'Photos of the current floor and of the light that comes in',
      'The canton where it will be installed',
    ],
  },
  faqs: [
    { question: 'What are 3D epoxy floors?', answer: 'They are resin floors with metallic pigments that create a sense of depth. Some have a printed image under clear resin, but what gets installed most in homes and businesses is metallic, because the effect needs no photo and does not go out of style.' },
    { question: 'What is a sparkle floor?', answer: 'It is an epoxy floor with glitter particles inside the resin. It can be made with silver or gold glints; the best known has a black background.' },
    { question: 'Will the floor look exactly like the photo?', answer: 'It will follow the same color and effect, but it will not be identical. The resin moves on its own as it settles, which makes each floor unique. That is why you approve a color sample before installation.' },
    { question: 'How much does a designer epoxy floor cost?', answer: PRICE_ANSWER },
    { question: 'Can you add a logo or a drawing?', answer: 'Yes. A logo can be embedded, or two colors can be combined with a defined line. Send us the file and measurements and we will tell you how it would look best.' },
    { question: 'Do the colors turn yellow in the sun?', answer: 'Unprotected epoxy resin does change tone in direct sun. A final coat of UV-resistant polyurethane or polyaspartic reduces it a great deal, especially on terraces and next to large windows.' },
  ],
  related: {
    heading: 'Keep exploring',
    items: [
      { label: 'Luxury epoxy floors', href: '/pisos-epoxicos-premium', note: 'For high-end projects' },
      { label: 'Epoxy floors for homes', href: '/pisos-epoxicos-residenciales', note: 'Which finish goes in each room' },
      { label: 'Designs and trends', href: '/guias/epoxy-floor-design-trends', note: 'Ideas and inspiration' },
      { label: 'Liquid porcelain and granite', href: '/resina-epoxica-para-pisos', note: 'Names, prices and calculator' },
      { label: 'Types of epoxy resin', href: '/guias/types-of-epoxy-resin', note: 'Which one suits each use' },
      { label: 'River tables', href: '/mesas-de-resina-epoxica', note: 'The same resin, in wood' },
    ],
  },
  final: { lead: 'Already have', main: 'the design in mind?', sub: 'Send us a reference photo and the square meters. We will tell you if it can be done and how it would look in your space.' },
};

export const premiumEn: LandingCopy = {
  title: 'Luxury epoxy floors in Costa Rica: premium and custom',
  description:
    'Luxury epoxy floors for high-end homes, hotels, showrooms and restaurants in Costa Rica. Custom color, sample before installation and a 5 mm system.',
  keywords:
    'luxury epoxy floors Costa Rica, premium epoxy floors, custom epoxy floors, elegant resin floors, luxury floors for homes, floors for hotels and showrooms, flooring for architects',
  serviceType: 'Premium epoxy floor installation',
  crumb: 'Luxury',
  parent: PARENT,
  eyebrow: 'Homes, hotels and showrooms · All of Costa Rica',
  h1Main: 'Luxury epoxy floors',
  h1Lead: 'made for projects that care about detail',
  lede: 'A resin floor made for one place only: the color is matched to the project, the design is discussed with whoever signs off on it, and nothing is applied until the sample is approved.',
  heroAlt: 'Glossy black luxury epoxy floor with gold veins at the entrance of a home',
  waMessage: 'Hello SobrePoxi, I would like a quote for a premium epoxy floor for a project',
  facts: [['Custom', 'color and design for the project'], ['Sample first', 'approved before installation'], THICKNESS_FACT, PRICE_FACT],
  intro: {
    heading: 'What makes an epoxy floor premium?',
    paragraphs: [
      'It is not just the shine. A high-end floor shows in the edges, in how it meets a step or a large window, and in looking just as good by daylight as at night. All of that is decided before the first bucket of resin is opened.',
      'It is also in what you do not see. Systems of 1.5 to 2 mm are common on the market; our standard is 5 mm. That extra material is what holds up the finish when the space is really used.',
    ],
  },
  options: {
    heading: 'Where a floor of this level goes',
    sub: 'Four settings where the floor is part of the design, not the background.',
    items: [
      { name: 'High-end homes', text: 'Entrances, double-height living rooms and main bedrooms, with the same floor running from one space to the next.', image: IMG.blackGold, alt: 'Home entrance with a black mirror epoxy floor and gold veins', href: '/product/black-mirror-epoxy-floor' },
      { name: 'Hotels and lobbies', text: 'A joint-free surface that cleans quickly between one group of guests and the next.', image: IMG.livingMarble, alt: 'Social area with a high-gloss marble effect epoxy floor' },
      { name: 'Showrooms and stores', text: 'The reflection multiplies the lighting and the product becomes the focus.', image: IMG.sparkleHall, alt: 'Black sparkle epoxy floor for a showroom', href: '/product/black-sparkle-epoxy-floor' },
      { name: 'Restaurants and bars', text: 'A signature color customers remember, with texture where water is a risk.', image: IMG.magma, alt: 'Magma red epoxy floor for a restaurant or bar', href: '/product/piso-epoxico-rojo-magma' },
    ],
  },
  table: {
    heading: 'Decisions worth settling before we start',
    sub: 'The list we use with homeowners, architects and interior designers.',
    columns: ['Decision', 'Why it matters', 'When it is set'],
    rows: [
      ['Color and tone', 'Natural and artificial light change how resin looks', 'With the sample, viewed on site'],
      ['Direction of the veins', 'It guides the eye and can make a space feel longer or shorter', 'On the floor plan, before application'],
      ['Transitions', 'Steps, doors and changes of material are solved in advance', 'At the site visit'],
      ['Gloss level', 'Mirror, satin or textured depending on use', 'With the sample'],
      ['Construction sequence', 'The floor goes in when there is no more dust or pending paint', 'With the project manager'],
    ],
  },
  pricing: {
    heading: 'How much does a luxury epoxy floor cost?',
    sub: PRICE_ANSWER,
    items: [
      ['Design complexity', 'Several color layers, embedded objects or tone changes between rooms.'],
      ['Demands on the base', 'A mirror finish needs finer leveling than a textured one.'],
      ['Edge details', 'Stairs, baseboards and junctions with glass or wood.'],
      ['Coordination', 'Schedules, access and phases when other contractors are on site.'],
    ],
  },
  steps: { heading: 'How we run a project', items: STEPS },
  brief: {
    heading: 'If you are an architect or designer',
    sub: 'Send us what you have; we work to your specification.',
    items: [
      'Floor plan or measurements of the area',
      'Material palette and visual references',
      'Date when the space will be free of other trades',
      'Intended use: home, hotel, retail or restaurant',
      'Whether you need samples to show your client',
    ],
  },
  faqs: [
    { question: 'What is the difference between a premium epoxy floor and an ordinary one?', answer: 'Thickness, preparation and level of detail. We work with a standard 5 mm system, match the color to the project and get a sample approved before application. Ordinary floors are often 1.5 to 2 mm with a fixed color catalog.' },
    { question: 'Can you match a specific color?', answer: 'Yes. With the color reference we prepare a sample to view on site, because the light in each place changes how the resin looks.' },
    { question: 'Do you work with architects and interior designers?', answer: 'Yes. We coordinate samples for the client, technical support during construction and our start date according to the progress of the other trades.' },
    { question: 'How much does a luxury epoxy floor cost in Costa Rica?', answer: PRICE_ANSWER },
    { question: 'Is such a glossy floor easy to keep up?', answer: 'It is cleaned with water and mild soap. Dark and mirror tones show more dust and fine scratches; in a busy space, a satin finish or a mid tone ages better.' },
    { question: 'Do you make furniture to match the floor?', answer: 'Yes. We make wood and resin tables, bar counters and console tables, and the color can be coordinated with the floor.' },
  ],
  related: {
    heading: 'Keep exploring',
    items: [
      { label: 'Decorative epoxy floors', href: '/pisos-epoxicos-decorativos', note: 'All the effects compared' },
      { label: 'High-end furniture', href: '/luxury-furniture', note: 'Custom wood and resin' },
      { label: 'Epoxy resin tables', href: '/mesas-de-resina-epoxica', note: 'River tables and dining tables' },
      { label: 'Epoxy floors in Guanacaste', href: '/pisos-epoxicos-guanacaste', note: 'Beach houses and hotels' },
      { label: 'Epoxy floor installation', href: '/epoxy-floors', note: 'The full service' },
      { label: 'Design trends', href: '/guias/epoxy-floor-design-trends', note: 'Ideas for your project' },
    ],
  },
  final: { lead: 'Tell us', main: 'about your project', sub: 'Send us a floor plan, photos or a rough idea. We start with the sample.' },
};

export const industrialEn: LandingCopy = {
  title: 'Industrial epoxy floors in Costa Rica: warehouses, plants',
  description:
    'Industrial epoxy floor installation in Costa Rica for warehouses, food plants, workshops and retail. Done in phases so your operation keeps running.',
  keywords:
    'industrial epoxy floors Costa Rica, industrial flooring Costa Rica, warehouse epoxy floor, auto shop epoxy floor, food plant flooring, commercial kitchen floor, commercial epoxy floor, warehouse line marking',
  serviceType: 'Industrial epoxy floor installation',
  crumb: 'Industrial',
  parent: PARENT,
  eyebrow: 'Warehouses · Plants · Workshops · Retail',
  h1Main: 'Industrial epoxy floors',
  h1Lead: 'for operations that cannot stop',
  lede: 'Continuous surfaces for forklifts, spills, constant washing and heavy traffic. We install in sections, at night or on weekends, around the way your operation works.',
  heroAlt: 'Warehouse with a gray industrial epoxy floor, shelving and yellow marking lines',
  waMessage: 'Hello SobrePoxi, I would like a quote for an industrial epoxy floor',
  facts: [PRICE_FACT, THICKNESS_FACT, ['In phases', 'so your operation keeps running'], ['Line marking', 'for lanes and safety zones']],
  intro: {
    heading: 'When does an industrial epoxy floor make sense?',
    paragraphs: [
      'When the concrete gives off dust, absorbs oil, stains or is hard to clean. The epoxy system seals the slab into a single surface: less dust on your product, faster cleaning and traffic zones marked on the floor itself.',
      'Not every warehouse needs the same thing. An aisle used by pallet jacks is not specified like a wash room or a workshop with solvents. That is why thickness, texture and top coat are defined after seeing the slab and understanding what happens on it every day.',
    ],
  },
  options: {
    heading: 'Solutions by type of operation',
    sub: 'What changes from one floor to another is the use, not just the color.',
    items: [
      { name: 'Warehouses and distribution centers', text: 'A surface that resists tire abrasion, with marked lanes and loading areas.', image: IMG.warehouse, alt: 'Industrial epoxy floor in a warehouse with shelving and yellow markings' },
      { name: 'Food plants and kitchens', text: 'No joints where residue builds up, washable and textured for wet work.', image: IMG.foodPlant, alt: 'Seamless gray epoxy floor with a steel drain channel in a food plant' },
      { name: 'Auto repair shops', text: 'Resists oil and fuel. Spills stay on the floor and not in the slab; harsh products should be wiped up soon.', image: IMG.industrial, alt: 'Dark glossy industrial epoxy floor in a warehouse with racks' },
      { name: 'Factories and manufacturing', text: 'Quartz reinforcement where tools or heavy machinery cause impact.', image: IMG.distribution, alt: 'Industrial building with a heavy traffic epoxy floor' },
      { name: 'Offices, clinics and stores', text: 'Self-leveling solid color: a clean look and simple maintenance.', image: IMG.solid, alt: 'Self-leveling epoxy floor for offices and clinics', href: '/guias/epoxy-floors-for-businesses' },
      { name: 'Gyms and parking areas', text: 'Non-slip textured flakes that hide daily wear.', image: IMG.flakes, alt: 'Flake epoxy floor for parking areas and gyms' },
    ],
  },
  table: {
    heading: 'What gets specified for each use',
    sub: 'The questions we answer when we assess your plant.',
    columns: ['Use', 'Main demand', 'What is defined at the visit'],
    rows: [
      ['Forklift traffic', 'Abrasion and point loads', 'Thickness, quartz reinforcement and condition of the joints'],
      ['Washing with water and chemicals', 'Permeability and slipping', 'Slopes, texture and finishing against the walls'],
      ['Oil or solvent spills', 'Chemical attack', 'Type of top coat according to the products used'],
      ['Dry warehouse', 'Dust and order', 'Color, line marking and gloss to improve the light'],
      ['Customer area', 'Appearance', 'Decorative finish and installation hours'],
    ],
  },
  pricing: {
    heading: 'How much does an industrial epoxy floor cost?',
    sub: PRICE_ANSWER,
    items: [
      ['Condition of the slab', 'Cracks, open joints and weak areas are repaired before application.'],
      ['Demands of use', 'Heavy traffic and chemicals may call for more thickness or a different top coat.'],
      ['Schedule', 'Working at night, in sections or on weekends changes the logistics.'],
      ['Line marking', 'Lanes, color codes and safety zones are quoted with the floor.'],
    ],
  },
  cases: {
    heading: 'Industrial projects',
    sub: 'Two references of scale to help you size your project.',
    items: [
      { tag: '1,200 m²', name: 'Food production plant, Coyol de Alajuela', text: 'A deteriorated floor replaced with a continuous, washable, joint-free surface without stopping operations.' },
      { tag: '800 m²', name: 'Distribution center, Zona Franca Metropolitana', text: 'Heavy traffic floor with forklift lanes, loading areas and safety markings, installed over a weekend.' },
    ],
  },
  steps: {
    heading: 'How we install without stopping your operation',
    items: [
      ['On-site assessment', 'We check moisture, joints, slab strength, the products you use and your hours. If the visit has a cost, we tell you when we schedule it.'],
      ['Phased plan', 'We divide the area so there is always space in operation: by bay, by shift or on weekends.'],
      ['Preparation and application', 'Grinding or shot blasting, joint repair, primer, resin coats and reinforcement where needed.'],
      ['Line marking and handover', 'Top coat, lanes and signage. Foot traffic after 24 hours; heavy traffic once the system has fully cured.'],
    ],
  },
  brief: {
    heading: 'Details to quote your warehouse or plant',
    sub: 'With this we arrive at the visit with a proposal well underway.',
    items: [
      'Square meters and photos of the slab',
      'What moves on it: people, pallet jacks or forklifts',
      'Products that spill on it or that you wash with',
      'Hours when each zone can be closed',
      'Audit or free trade zone requirements, if any',
    ],
  },
  faqs: [
    { question: 'How much does an industrial epoxy floor cost in Costa Rica?', answer: PRICE_ANSWER },
    { question: 'Can you install without stopping our operation?', answer: 'Yes, by working in sections, on night shifts or on weekends. During the assessment we build a phased plan so there is always an area running.' },
    { question: 'Can it handle forklifts?', answer: 'Yes, if it is specified for them. What matters most is the condition of the slab, the thickness of the system and the type of tire. That is why traffic is reviewed at the visit before the system is defined.' },
    { question: 'Is it suitable for plants that work under HACCP?', answer: "Yes. HACCP is the plant's control system, not a seal you put on a floor. What the floor contributes is a continuous, washable surface with no joints where residue can build up. If your audit asks for technical data sheets of the materials, request them with your quote." },
    { question: 'What if the concrete is badly damaged?', answer: 'It gets repaired first: cracks, worn joints, holes and uneven areas. If the slab has a moisture or structural problem, we tell you before quoting the resin.' },
    { question: 'How long does an industrial epoxy floor last?', answer: 'It depends on traffic and cleaning. A system that is well prepared and specified for its use lasts 15 to 20 years; high-wear zones can be recoated without replacing the whole floor.' },
    { question: 'Do you work in free trade zones and outside San José?', answer: 'Yes, we work all over the country. Tell us which permits or safety inductions the industrial park requires so we can include them in the plan.' },
  ],
  related: {
    heading: 'Keep exploring',
    items: [
      { label: 'Epoxy floors for businesses', href: '/guias/epoxy-floors-for-businesses', note: 'Restaurants, stores and offices' },
      { label: 'Epoxy floor installation', href: '/epoxy-floors', note: 'The full service' },
      { label: 'Types of epoxy resin', href: '/guias/types-of-epoxy-resin', note: 'Which system fits each use' },
      { label: 'Maintenance', href: '/guias/epoxy-floor-maintenance', note: 'So it lasts as long as it should' },
      { label: 'Epoxy floors in Alajuela', href: '/pisos-epoxicos-alajuela', note: 'Coyol and free trade zones' },
      { label: 'Epoxy floors in Heredia', href: '/pisos-epoxicos-heredia', note: 'Industrial parks' },
    ],
  },
  final: { lead: "Let's schedule", main: 'your plant assessment', sub: 'Send us square meters, photos of the slab and your operating hours. We come back with a phased plan.' },
};
