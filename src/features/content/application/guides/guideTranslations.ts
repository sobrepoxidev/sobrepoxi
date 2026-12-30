import { GUIDE_SLUG_PAIRS } from '@/shared/seo/guideSlugPairs';
import { getGuideBySlug, type Guide } from './data';

type GuideLocale = Guide['locale'];

/**
 * Real path of a guide in each language that has it. A guide without
 * translation returns only its own language, so hreflang never points to a URL
 * that redirects.
 */
export function getGuidePaths(slug: string, locale: GuideLocale): Partial<Record<GuideLocale, string>> {
  const other: GuideLocale = locale === 'es' ? 'en' : 'es';
  const pair = GUIDE_SLUG_PAIRS.find(([es, en]) => (locale === 'es' ? es : en) === slug);
  const translated = pair ? pair[other === 'es' ? 0 : 1] : slug;

  return {
    [locale]: `/${locale}/guias/${slug}`,
    ...(getGuideBySlug(translated, other) && { [other]: `/${other}/guias/${translated}` }),
  };
}
