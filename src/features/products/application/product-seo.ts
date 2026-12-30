// Pure SEO rules for product pages: floor detection, product kind and parent hub.

export type SeoLocale = 'es' | 'en'

export interface ProductHub {
  href: string
  label: Record<SeoLocale, string>
}

interface ProductKindRule {
  tags: readonly string[]
  label: Record<SeoLocale, string>
}

// Order matters: the first rule with a matching tag wins.
const KIND_RULES: readonly ProductKindRule[] = [
  { tags: ['mesa-de-comedor'], label: { es: 'Mesa de comedor de resina y madera', en: 'Resin and wood dining table' } },
  { tags: ['mesa-de-centro'], label: { es: 'Mesa de centro de resina y madera', en: 'Resin and wood coffee table' } },
  { tags: ['mesa-de-bar'], label: { es: 'Mesa de bar de resina y madera', en: 'Resin and wood bar table' } },
  { tags: ['mesas-de-noche'], label: { es: 'Mesas de noche de resina y madera', en: 'Resin and wood nightstands' } },
  { tags: ['escritorio'], label: { es: 'Escritorio de resina y madera', en: 'Resin and wood desk' } },
  { tags: ['barra'], label: { es: 'Barra de resina y madera', en: 'Resin and wood bar counter' } },
  { tags: ['isla-de-cocina'], label: { es: 'Cubierta de resina para isla de cocina', en: 'Resin kitchen island top' } },
  { tags: ['cubierta-de-bano'], label: { es: 'Cubierta de baño de resina y madera', en: 'Resin and wood vanity top' } },
  { tags: ['cabecera'], label: { es: 'Cabecera de cama de resina y madera', en: 'Resin and wood headboard' } },
  { tags: ['consola'], label: { es: 'Consola de resina y madera', en: 'Resin and wood console table' } },
  { tags: ['banca'], label: { es: 'Banca de resina y madera', en: 'Resin and wood bench' } },
  { tags: ['repisas'], label: { es: 'Repisas de resina y madera', en: 'Resin and wood shelves' } },
  { tags: ['tablas-de-servir'], label: { es: 'Tablas de servir de resina y madera', en: 'Resin and wood serving boards' } },
  { tags: ['reloj'], label: { es: 'Reloj de pared de resina y madera', en: 'Resin and wood wall clock' } },
  { tags: ['mesa-de-tablon'], label: { es: 'Mesa de madera maciza y resina', en: 'Solid wood slab and resin table' } },
  { tags: ['mesa-playa'], label: { es: 'Mesa de resina epóxica tipo playa', en: 'Beach-style epoxy resin table' } },
  { tags: ['coastal-series'], label: { es: 'Mesa río de resina y madera', en: 'Resin and wood river table' } },
  { tags: ['pata de mesa', 'patas', 'bases', 'base'], label: { es: 'Bases y patas de mesa en acero', en: 'Steel table bases and legs' } },
]

const TABLE_TAGS: readonly string[] = [
  'mesa-de-comedor',
  'mesa-de-centro',
  'mesa-de-bar',
  'mesas-de-noche',
  'mesa-de-tablon',
  'mesa-playa',
  'coastal-series',
]

export function isFloorProduct(
  name: string | null | undefined,
  displayName: string | null | undefined,
): boolean {
  const pattern = /floor|piso/i
  return pattern.test(name ?? '') || pattern.test(displayName ?? '')
}

export function getProductKind(tags: string[] | null | undefined, locale: SeoLocale): string | null {
  const rule = KIND_RULES.find((r) => r.tags.some((tag) => tags?.includes(tag)))
  return rule ? rule.label[locale] : null
}

export function getProductHub({
  isFloor,
  tags,
}: {
  isFloor: boolean
  tags: string[] | null | undefined
}): ProductHub {
  if (isFloor) {
    return {
      href: '/pisos-epoxicos-decorativos',
      label: { es: 'Ver pisos epóxicos decorativos', en: 'See decorative epoxy floors' },
    }
  }
  if (tags?.some((tag) => TABLE_TAGS.includes(tag))) {
    return {
      href: '/mesas-de-resina-epoxica',
      label: { es: 'Ver mesas de resina y madera a la medida', en: 'See custom resin and wood tables' },
    }
  }
  return {
    href: '/luxury-furniture',
    label: { es: 'Ver muebles de resina y madera a la medida', en: 'See custom resin and wood furniture' },
  }
}

// The specifications column mixes raw keys in both languages.
const SPEC_LABELS: Record<string, Record<SeoLocale, string>> = {
  tipo: { es: 'Tipo', en: 'Type' },
  color: { es: 'Color', en: 'Color' },
  finish: { es: 'Acabado', en: 'Finish' },
  acabado: { es: 'Acabado', en: 'Finish' },
  material: { es: 'Material', en: 'Material' },
  material_top: { es: 'Material del sobre', en: 'Top material' },
  compatible_tops: { es: 'Sobres compatibles', en: 'Compatible tops' },
  structure: { es: 'Estructura', en: 'Structure' },
  layers: { es: 'Capas', en: 'Coats' },
  area_m2: { es: 'Área de referencia (m²)', en: 'Reference area (m²)' },
  dimensions_cm: { es: 'Medidas (cm)', en: 'Dimensions (cm)' },
  height_cm: { es: 'Altura (cm)', en: 'Height (cm)' },
  altura_mm: { es: 'Altura (mm)', en: 'Height (mm)' },
  ancho_mm: { es: 'Ancho (mm)', en: 'Width (mm)' },
  perfil_mm: { es: 'Perfil (mm)', en: 'Profile (mm)' },
  weight_kg: { es: 'Peso (kg)', en: 'Weight (kg)' },
  load_capacity_kg: { es: 'Carga máxima (kg)', en: 'Load capacity (kg)' },
  niveladores: { es: 'Niveladores', en: 'Leveling feet' },
  use: { es: 'Uso', en: 'Use' },
  uso_recomendado: { es: 'Uso recomendado', en: 'Recommended use' },
  maintenance: { es: 'Mantenimiento', en: 'Maintenance' },
  mantenimiento: { es: 'Mantenimiento', en: 'Maintenance' },
  resistencia_quimica: { es: 'Resistencia química', en: 'Chemical resistance' },
  resistencia_mecanica: { es: 'Resistencia mecánica', en: 'Mechanical resistance' },
  note: { es: 'Nota', en: 'Note' },
}

// Floors are quoted with the 5 mm standard system and the final thickness is set
// at the site visit, so the old per-record thickness must not contradict it.
const THICKNESS_KEYS: readonly string[] = ['thickness_mm', 'espesor_aproximado_mm']

export function getProductSpecs(
  specifications: Record<string, unknown> | null | undefined,
  { isFloor, locale }: { isFloor: boolean; locale: SeoLocale },
): [label: string, value: string][] {
  return Object.entries(specifications ?? {})
    .filter(([key]) => !(isFloor && THICKNESS_KEYS.includes(key)))
    .map(([key, value]) => {
      const yesNo = locale === 'es' ? ['Sí', 'No'] : ['Yes', 'No']
      const text = typeof value === 'boolean' ? yesNo[value ? 0 : 1] : String(value)
      return [SPEC_LABELS[key]?.[locale] ?? key.replace(/_/g, ' '), text]
    })
}
