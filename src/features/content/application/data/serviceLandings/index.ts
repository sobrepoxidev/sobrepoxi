// Registry of the service landings. One query family per page, so they do not
// compete with each other or with /epoxy-floors, which keeps "pisos epóxicos
// Costa Rica" and "instalación de pisos epóxicos".
import { LANDING_IMAGES } from './images';
import { decorativeEs, industrialEs, premiumEs, residentialEs } from './floors.es';
import { decorativeEn, industrialEn, premiumEn, residentialEn } from './floors.en';
import { furnitureEs, tablesEs } from './furniture.es';
import { furnitureEn, tablesEn } from './furniture.en';
import type { ServiceLanding } from './types';

export type {
  LandingCase,
  LandingCopy,
  LandingKind,
  LandingLink,
  LandingLocale,
  LandingOption,
  ServiceLanding,
} from './types';

export const SERVICE_LANDINGS = {
  residential: {
    slug: 'pisos-epoxicos-residenciales',
    kind: 'floor',
    heroImage: LANDING_IMAGES.livingMarble,
    copy: { es: residentialEs, en: residentialEn },
  },
  decorative: {
    slug: 'pisos-epoxicos-decorativos',
    kind: 'floor',
    heroImage: LANDING_IMAGES.metallic,
    copy: { es: decorativeEs, en: decorativeEn },
  },
  premium: {
    slug: 'pisos-epoxicos-premium',
    kind: 'floor',
    heroImage: LANDING_IMAGES.blackGold,
    copy: { es: premiumEs, en: premiumEn },
  },
  industrial: {
    slug: 'industrial-epoxy-flooring',
    kind: 'floor',
    heroImage: LANDING_IMAGES.warehouse,
    copy: { es: industrialEs, en: industrialEn },
  },
  tables: {
    slug: 'mesas-de-resina-epoxica',
    kind: 'furniture',
    heroImage: LANDING_IMAGES.furnitureBanner,
    copy: { es: tablesEs, en: tablesEn },
  },
  furniture: {
    slug: 'luxury-furniture',
    kind: 'furniture',
    heroImage: LANDING_IMAGES.pacificXlSide,
    copy: { es: furnitureEs, en: furnitureEn },
  },
} satisfies Record<string, ServiceLanding>;

export type ServiceLandingKey = keyof typeof SERVICE_LANDINGS;
