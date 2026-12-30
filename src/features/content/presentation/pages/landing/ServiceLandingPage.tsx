/* --------------------------------------------------------------------------
 *  ServiceLandingPage · SobrePoxi
 *  Shared template for the service landings (residential, decorative, premium
 *  and industrial floors, tables, furniture). The copy lives in
 *  application/data/serviceLandings; this file only decides structure and
 *  structured data.
 * ----------------------------------------------------------------------- */

import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { buildMetadata, SEO_CONFIG } from '@/shared/seo/seoConfig';
import { JsonLd } from '@/shared/seo/JsonLd';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/shared/seo/structuredData';
import { buildWhatsAppUrl } from '@/shared/contact/whatsapp';
import { FLOOR_FINISHES } from '../../../application/floorPricing';
import {
  SERVICE_LANDINGS,
  type LandingLocale,
  type ServiceLanding,
  type ServiceLandingKey,
} from '../../../application/data/serviceLandings';
import { LandingHero } from '../../components/landing/LandingHero';
import { LandingCases, LandingIntro, LandingOptions } from '../../components/landing/LandingShowcase';
import {
  LandingBrief,
  LandingFaq,
  LandingFinal,
  LandingPricing,
  LandingRelated,
  LandingSteps,
  LandingTable,
} from '../../components/landing/LandingDetails';

const serif = Playfair_Display({ subsets: ['latin'], style: ['italic'], display: 'swap', variable: '--font-svl-serif' });
const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-svl-sans' });

type LandingParams = Promise<{ locale: string }>;

const toLocale = (locale: string): LandingLocale => (locale === 'es' ? 'es' : 'en');
const toAbsolute = (src: string) => (src.startsWith('http') ? src : `${SEO_CONFIG.siteUrl}${src}`);

export async function generateServiceLandingMetadata(key: ServiceLandingKey, params: LandingParams): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const { slug, heroImage, copy } = SERVICE_LANDINGS[key];
  const { title, description, keywords, heroAlt } = copy[locale];

  return buildMetadata({
    locale,
    pathname: `/${locale}/${slug}`,
    title,
    description,
    keywords,
    image: { url: toAbsolute(heroImage), width: 1200, height: 800, alt: heroAlt },
  });
}

function LandingSchemas({ landing, locale }: { landing: ServiceLanding; locale: LandingLocale }) {
  const copy = landing.copy[locale];
  const url = `${SEO_CONFIG.siteUrl}/${locale}/${landing.slug}`;
  const products = copy.options.items.filter((item) => item.href?.startsWith('/product/'));

  return (
    <>
      <JsonLd
        id="landing-breadcrumb"
        data={generateBreadcrumbSchema([
          { name: locale === 'es' ? 'Inicio' : 'Home', url: `/${locale}` },
          ...(copy.parent ? [{ name: copy.parent.label, url: `/${locale}${copy.parent.href}` }] : []),
          { name: copy.crumb, url: `/${locale}/${landing.slug}` },
        ])}
      />
      <JsonLd id="landing-faq" data={generateFAQSchema(copy.faqs)} />
      <JsonLd
        id="landing-service"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: copy.h1Main,
          serviceType: copy.serviceType,
          description: copy.description,
          url,
          image: toAbsolute(landing.heroImage),
          areaServed: { '@type': 'Country', name: 'Costa Rica' },
          provider: {
            '@type': 'HomeAndConstructionBusiness',
            name: 'SobrePoxi',
            url: SEO_CONFIG.siteUrl,
            telephone: SEO_CONFIG.company.phone,
          },
          // Furniture has no public price, so it carries no offer.
          ...(landing.kind === 'floor' && {
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'CRC',
              lowPrice: Math.min(...FLOOR_FINISHES.map((finish) => finish.minPerM2)),
              highPrice: Math.max(...FLOOR_FINISHES.map((finish) => finish.maxPerM2)),
              unitText: 'm2',
            },
          }),
        }}
      />
      {products.length > 0 && (
        <JsonLd
          id="landing-items"
          data={{
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: copy.options.heading,
            itemListElement: products.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.name,
              url: `${SEO_CONFIG.siteUrl}/${locale}${item.href}`,
            })),
          }}
        />
      )}
    </>
  );
}

export async function ServiceLandingPage({ landingKey, params }: { landingKey: ServiceLandingKey; params: LandingParams }) {
  const locale = toLocale((await params).locale);
  const landing: ServiceLanding = SERVICE_LANDINGS[landingKey];
  const copy = landing.copy[locale];
  // One ref per button position, to learn which part of the page converts.
  const quote = (position: string) => buildWhatsAppUrl(copy.waMessage, `${landing.slug}.${position}`);

  return (
    <main className={`${serif.variable} ${sans.variable} svl-sans min-h-screen bg-[#0b0a09] text-white`}>
      <style>{`
        .svl-serif { font-family: var(--font-svl-serif), Georgia, serif; }
        .svl-sans { font-family: var(--font-svl-sans), system-ui, Arial, sans-serif; }
      `}</style>
      <LandingSchemas landing={landing} locale={locale} />
      <LandingHero copy={copy} locale={locale} image={landing.heroImage} quoteHref={quote('hero')} />
      <LandingIntro intro={copy.intro} />
      <LandingOptions options={copy.options} locale={locale} />
      <LandingTable table={copy.table} />
      <LandingPricing pricing={copy.pricing} locale={locale} quoteHref={quote('precio')} showCalculator={landing.kind === 'floor'} />
      {copy.cases && <LandingCases cases={copy.cases} locale={locale} />}
      <LandingSteps steps={copy.steps} />
      <LandingBrief brief={copy.brief} locale={locale} quoteHref={quote('datos')} />
      <LandingFaq faqs={copy.faqs} locale={locale} />
      <LandingRelated related={copy.related} locale={locale} />
      <LandingFinal final={copy.final} locale={locale} quoteHref={quote('cierre')} />
    </main>
  );
}
