// next.config.ts
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { DUPLICATE_PRODUCTS } from './src/shared/seo/duplicateProducts';

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.tsx');

const GUIDE_SLUG_PAIRS: [es: string, en: string][] = [
  ['pisos-epoxicos-para-cocheras', 'epoxy-flooring-garages'],
  ['pisos-epoxicos-modernos-para-interiores', 'modern-epoxy-floors-interiors'],
  ['tipos-de-resina-epoxica', 'types-of-epoxy-resin'],
  ['mantenimiento-pisos-epoxicos', 'epoxy-floor-maintenance'],
  ['disenos-pisos-epoxicos-tendencias', 'epoxy-floor-design-trends'],
  ['muebles-resina-epoxica-guia', 'epoxy-resin-furniture-guide'],
  ['pisos-epoxicos-para-negocios', 'epoxy-floors-for-businesses'],
];

const SPANISH_ONLY_GUIDES: Record<string, string> = {
  'precios-pisos-epoxicos-costa-rica': 'resina-epoxica-para-pisos',
  'costo-piso-epoxico-metro-cuadrado': 'resina-epoxica-para-pisos',
  'cuanto-cuesta-piso-epoxico-cochera': 'resina-epoxica-para-pisos',
  'piso-epoxico-vs-porcelanato': 'pisos-epoxicos-residenciales',
  'precio-mesa-resina-epoxica': 'mesas-de-resina-epoxica',
};

/**
 * Complete Next.js configuration.
 *
 * - images.remotePatterns → allows hot-linking from Supabase & Vercel Blob.
 * - htmlLimitedBots       → disables streaming-metadata for listed crawlers
 *                           (they get the “classic” blocking HTML).
 */
const nextConfig: NextConfig = {
  // 1️⃣  Crawler control – disable streaming for these user-agents
  htmlLimitedBots: /Googlebot|bingbot|Baiduspider|YandexBot|DuckDuckBot|facebookexternalhit|Twitterbot|MyBot|OtherBot|SimpleCrawler/,

  // 2️⃣  Existing image-domain whitelist
  images: {
    // 1. Mantén las imágenes en caché 31 días en el edge
    minimumCacheTTL: 26_784_00,      // 60*60*24*31
    // 4. Define los tamaños que realmente usas (px)
    deviceSizes: [375, 640, 768, 1024, 1280],
    imageSizes: [16, 32, 48, 64, 96, 128],

    // 5. Lista blanca de calidades permitidas (novedad 2025)
    qualities: [40, 60, 75],          // la default (75) + dos reducidas
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'jhrrachvacurxgotsvbf.supabase.co',
        pathname: '/storage/v1/object/**',
      },
      {
        protocol: 'https',
        hostname: 'hhn7iitaso3wzd0d.public.blob.vercel-storage.com',
      },
    ],
  },

  async redirects() {
    return [
      {
        source: '/:locale/luxury-design-flooring',
        destination: '/:locale/epoxy-floors',
        permanent: true,
      },
      // Old event pages that no longer exist — redirect to home
      {
        source: '/:locale/feria-artesanias',
        destination: '/:locale',
        permanent: true,
      },
      {
        source: '/:locale/feria-artesanias-terminos',
        destination: '/:locale',
        permanent: true,
      },
      // Retired guide that still gets impressions: its intent lives in the
      // industrial landing.
      {
        source: '/:locale(es|en)/guias/pisos-epoxicos-industriales-bodegas',
        destination: '/:locale/industrial-epoxy-flooring',
        permanent: true,
      },
      {
        source: '/es/guias/pisos-epoxicos-costa-rica',
        destination: '/es/epoxy-floors',
        permanent: true,
      },
      // Misspelled price-guide URLs seen in Search Console.
      ...['precios-epoxicos-costa-rica', 'precios-pisos-epoxicos-costarica', 'precios-pisos-pisos-epoxicos-costa-rica'].map((slug) => ({
        source: `/es/guias/${slug}`,
        destination: '/es/guias/precios-pisos-epoxicos-costa-rica',
        permanent: true,
      })),
      // Guides whose slug changes with the language: the language switcher
      // keeps the slug, so the crossed URL must land on its translation.
      ...GUIDE_SLUG_PAIRS.flatMap(([es, en]) => [
        { source: `/en/guias/${es}`, destination: `/en/guias/${en}`, permanent: true },
        { source: `/es/guias/${en}`, destination: `/es/guias/${es}`, permanent: true },
      ]),
      // Guides that only exist in Spanish go to the matching English landing.
      ...Object.entries(SPANISH_ONLY_GUIDES).map(([slug, landing]) => ({
        source: `/en/guias/${slug}`,
        destination: `/en/${landing}`,
        permanent: true,
      })),
      // Duplicate product records (same photos and text) consolidate in one URL.
      ...Object.entries(DUPLICATE_PRODUCTS).map(([duplicate, original]) => ({
        source: `/:locale(es|en)/product/${duplicate}`,
        destination: `/:locale/product/${original}`,
        permanent: true,
      })),
      // Bare /products without locale — redirect to default locale
      {
        source: '/products',
        destination: '/es/products',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/_next/image',             // respuesta del optimizer
        headers: [
          {
            key  : 'Cache-Control',
            value: 'public, max-age=2678400, stale-while-revalidate=86400'
          }
        ]
      }
    ];
  }

  // 3️⃣  Any other Next.js options you may add later…
  // reactStrictMode: true,
};

export default withNextIntl(nextConfig);
