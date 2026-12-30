// Types
export type { ContactInfo, NavigationLink } from './application/distribute';

// Use cases
export { getContactInformation } from './application/use-cases/getContactInfo';
export { getNavigation } from './application/use-cases/getNavigationLinks';
export { getFooterNavigation } from './application/use-cases/getFooterNavigation';

// Guides
export { getGuides, getGuideBySlug, getAllGuideSlugs, getRelatedGuides, getGuideCategories } from './application/guides/data';
export type { Guide, GuideVideo } from './application/guides/data';

export { getGuidePaths } from './application/guides/guideTranslations';

// Videos (educational video catalog + VideoObject helpers)
export { VIDEO_SLUGS, VIDEO_CATALOG, VIDEO_DURATION_ISO, VIDEO_UPLOAD_DATE, getVideoEntry, getVideos, getVideoFileUrls, buildGuideVideo, buildVideoObjectJsonLd } from './application/guides/videos';
export type { VideoEntry, VideoLocaleContent, VideoSlug, VideoLocale } from './application/guides/videos';

// City epoxy pages (SEO local) — data only; the component is imported
// directly from its file to avoid a circular barrel dependency.
export { CITY_CONFIGS, getCityConfig, getAllCitySlugs } from './application/cityEpoxyData';
export type { CityEpoxyConfig } from './application/cityEpoxyData';

// Components
export { default as Navbar } from './presentation/components/Navbar';
export { default as NavbarClient } from './presentation/components/NavbarClient';
export { default as Footer } from './presentation/components/Footer';
export { default as WhatsAppBubble } from './presentation/components/WhatsAppBubble';
export { default as UserDropdown } from './presentation/components/UserDropdown';
export { default as FormMail } from './presentation/components/FormMail';
export { default as LocaleSwitcher } from './presentation/components/LocaleSwitcher';
export { default as LocaleSwitcherSelect } from './presentation/components/LocaleSwitcherSelect';
export { default as ScrollToTopButton } from './presentation/components/ScrollToTopButton'
export { default as OptimizedNew } from './presentation/components/OptimizedNew';;

// Providers & State
export { ContentProvider, useContentContext } from './presentation/state/ContentContext';
