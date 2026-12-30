import Link from 'next/link';
import { createServerSupabaseClient } from '@/shared/supabase/server';
import { DUPLICATE_PRODUCTS } from '@/shared/seo/duplicateProducts';
import { getProductHub, isFloorProduct, type SeoLocale } from '../../application/product-seo';

interface IndexedProduct {
  name: string;
  name_es: string | null;
  name_en: string | null;
  tags: string[] | null;
}

const GROUPS: { href: string; title: Record<SeoLocale, string> }[] = [
  { href: '/pisos-epoxicos-decorativos', title: { es: 'Pisos epóxicos', en: 'Epoxy floors' } },
  { href: '/mesas-de-resina-epoxica', title: { es: 'Mesas de resina y madera', en: 'Resin and wood tables' } },
  { href: '/luxury-furniture', title: { es: 'Muebles, bases y decoración', en: 'Furniture, bases and decor' } },
];

/**
 * Server-rendered list of every active product. The grid above loads in the
 * browser, so without this block the catalogue gives crawlers no link at all.
 */
export async function CatalogIndex({ locale }: { locale: SeoLocale }) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('products')
    .select('name, name_es, name_en, tags')
    .eq('is_active', true)
    .order(locale === 'es' ? 'name_es' : 'name_en', { ascending: true });

  if (error || !data) {
    console.error('[CatalogIndex]', error?.message);
    return null;
  }

  const products = (data as IndexedProduct[])
    .filter(({ name }) => name && !(name in DUPLICATE_PRODUCTS))
    .map((product) => {
      const label = (locale === 'es' ? product.name_es : product.name_en) ?? product.name;
      const hub = getProductHub({ isFloor: isFloorProduct(product.name, label), tags: product.tags });
      return { name: product.name, label, hub: hub.href };
    });

  return (
    <section className="border-t border-white/10 bg-[#121212] px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-2xl font-bold text-white">
          {locale === 'es' ? 'Todo el catálogo' : 'Full catalogue'}
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {GROUPS.map((group) => (
            <div key={group.href}>
              <h3 className="mb-2 text-lg font-semibold">
                <Link href={`/${locale}${group.href}`} className="inline-flex min-h-11 items-center text-amber-400 hover:text-amber-300">
                  {group.title[locale]}
                </Link>
              </h3>
              <ul>
                {products
                  .filter((product) => product.hub === group.href)
                  .map((product) => (
                    <li key={product.name}>
                      <Link href={`/${locale}/product/${product.name}`} className="inline-block py-1.5 text-gray-300 hover:text-white">
                        {product.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
