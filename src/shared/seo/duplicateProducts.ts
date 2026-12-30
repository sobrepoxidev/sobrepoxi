/**
 * Product records that repeat the photos and text of another one. The duplicate
 * URL redirects to the original (next.config.ts) and stays out of the sitemap,
 * so Google sees a single page per finish or model.
 */
export const DUPLICATE_PRODUCTS: Record<string, string> = {
  'black-sparkle-epoxy-floor-category': 'black-sparkle-epoxy-floor',
  'beige-gold-marble-epoxy-floor': 'beige-gold-epoxy-floor',
  'deep-ocean-m-oval-2': 'deep-ocean-m-oval-1',
  'pacific-coast-xl-length-4m-width-2m-2': 'pacific-coast-xl-length-4m-width-2m-1',
};

/** Value for a PostgREST `not in` filter over `products.name`. */
export const DUPLICATE_NAMES_FILTER = `(${Object.keys(DUPLICATE_PRODUCTS).join(',')})`;
