// Shape of the service landings (floors by use, tables, furniture). One data
// file per locale and one shared template keep every page of the cluster with
// the same structure while each one owns a different search intent.

export type LandingLocale = 'es' | 'en';
export type LandingKind = 'floor' | 'furniture';

/** Internal link. `href` never carries the locale prefix. */
export interface LandingLink {
  label: string;
  href: string;
  note: string;
}

export interface LandingOption {
  name: string;
  text: string;
  image: string;
  alt: string;
  /** Internal route without locale. Omit when there is no page to send to. */
  href?: string;
}

export interface LandingCase {
  tag: string;
  name: string;
  text: string;
  /** Photo of the finished job. Only real work by the workshop goes here. */
  photo?: { src: string; alt: string };
  /** Internal route without locale. */
  href?: string;
}

export interface LandingCopy {
  title: string;
  description: string;
  keywords: string;
  serviceType: string;
  crumb: string;
  parent?: { label: string; href: string };
  eyebrow: string;
  /** The H1 is `h1Main` (the phrase people search) followed by `h1Lead`. */
  h1Main: string;
  h1Lead: string;
  lede: string;
  heroAlt: string;
  waMessage: string;
  facts: [string, string][];
  intro: { heading: string; paragraphs: string[] };
  options: { heading: string; sub: string; items: LandingOption[] };
  table: { heading: string; sub: string; columns: string[]; rows: string[][] };
  pricing: { heading: string; sub: string; items: [string, string][] };
  cases?: { heading: string; sub: string; items: LandingCase[] };
  steps: { heading: string; items: [string, string][] };
  brief: { heading: string; sub: string; items: string[] };
  faqs: { question: string; answer: string }[];
  related: { heading: string; items: LandingLink[] };
  final: { lead: string; main: string; sub: string };
}

export interface ServiceLandingConfig {
  slug: string;
  kind: LandingKind;
  heroImage: string;
}

export interface ServiceLanding extends ServiceLandingConfig {
  copy: Record<LandingLocale, LandingCopy>;
}
