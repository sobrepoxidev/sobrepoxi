// Maps each guide to the service page that owns its topic (internal linking).

import type { Guide } from './data'

export interface GuideLanding {
  href: string
  label: string
}

interface LandingRule {
  href: string
  label: Record<Guide['locale'], string>
  slugs: readonly string[]
}

const TABLES: LandingRule = {
  href: '/mesas-de-resina-epoxica',
  label: { es: 'Ver mesas de resina y madera', en: 'See resin and wood tables' },
  slugs: ['precio-mesa-resina-epoxica'],
}

// Checked in order, before the "Learn" category fallback to tables.
const RULES: readonly LandingRule[] = [
  {
    href: '/luxury-furniture',
    label: { es: 'Ver muebles de resina y madera', en: 'See resin and wood furniture' },
    slugs: ['muebles-resina-epoxica-guia', 'epoxy-resin-furniture-guide', 'que-podemos-hacer'],
  },
  TABLES,
  {
    href: '/pisos-epoxicos-residenciales',
    label: { es: 'Ver pisos epóxicos para casas', en: 'See epoxy floors for homes' },
    slugs: [
      'pisos-epoxicos-para-cocheras',
      'cuanto-cuesta-piso-epoxico-cochera',
      'pisos-epoxicos-modernos-para-interiores',
      'piso-epoxico-vs-porcelanato',
      'epoxy-flooring-garages',
      'modern-epoxy-floors-interiors',
    ],
  },
  {
    href: '/pisos-epoxicos-decorativos',
    label: { es: 'Ver pisos epóxicos decorativos', en: 'See decorative epoxy floors' },
    slugs: ['disenos-pisos-epoxicos-tendencias', 'epoxy-floor-design-trends'],
  },
  {
    href: '/industrial-epoxy-flooring',
    label: {
      es: 'Ver pisos epóxicos industriales y comerciales',
      en: 'See industrial and commercial epoxy floors',
    },
    slugs: ['pisos-epoxicos-para-negocios', 'epoxy-floors-for-businesses'],
  },
]

const FALLBACK: LandingRule = {
  href: '/epoxy-floors',
  label: { es: 'Ver instalación de pisos epóxicos', en: 'See epoxy floor installation' },
  slugs: [],
}

const TABLE_CATEGORIES: readonly string[] = ['aprenda', 'learn']

export function getGuideLanding(
  guide: Pick<Guide, 'slug' | 'categorySlug'>,
  locale: Guide['locale'],
): GuideLanding {
  const rule =
    RULES.find((r) => r.slugs.includes(guide.slug)) ??
    (TABLE_CATEGORIES.includes(guide.categorySlug) ? TABLES : FALLBACK)
  return { href: rule.href, label: rule.label[locale] }
}
