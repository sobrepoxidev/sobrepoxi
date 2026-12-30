import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import type { LandingCopy, LandingLocale } from '../../../application/data/serviceLandings';

interface LandingHeroProps {
  copy: LandingCopy;
  locale: LandingLocale;
  image: string;
  quoteHref: string;
}

export function LandingHero({ copy, locale, image, quoteHref }: LandingHeroProps) {
  const isEs = locale === 'es';

  return (
    <header className="relative overflow-hidden">
      <Image src={image} alt={copy.heroAlt} fill priority sizes="100vw" className="object-cover" />
      {/* The photos are bright: the text needs its own dark side, and the photo
          has to melt into the page before the facts row. */}
      <div className="absolute inset-0 bg-[#0b0a09]/55 md:bg-transparent md:bg-gradient-to-r md:from-[#0b0a09]/95 md:via-[#0b0a09]/65 md:via-45% md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0b0a09] via-[#0b0a09]/75 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 md:pb-14 md:pt-20">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-white/70">
          <Link href={`/${locale}`} className="py-1 hover:text-white">{isEs ? 'Inicio' : 'Home'}</Link>
          <ChevronRight aria-hidden className="h-3.5 w-3.5" />
          {copy.parent && (
            <>
              <Link href={`/${locale}${copy.parent.href}`} className="py-1 hover:text-white">{copy.parent.label}</Link>
              <ChevronRight aria-hidden className="h-3.5 w-3.5" />
            </>
          )}
          <span aria-current="page" className="text-white">{copy.crumb}</span>
        </nav>

        <p className="mb-4 text-sm font-medium text-amber-300">{copy.eyebrow}</p>
        <h1 className="mb-6 max-w-3xl text-balance">
          <span className="gold-gradient-bright block text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {copy.h1Main}
          </span>{' '}
          <span className="svl-serif mt-2 block text-2xl font-normal italic leading-tight text-white sm:text-3xl md:text-4xl">
            {copy.h1Lead}
          </span>
        </h1>
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/85">{copy.lede}</p>

        <div className="flex flex-wrap gap-3">
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-7 font-semibold text-black transition-opacity hover:opacity-90"
          >
            {isEs ? 'Cotizar por WhatsApp' : 'Get a quote on WhatsApp'}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
          <a
            href="#opciones"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-7 font-semibold text-white transition-colors hover:border-white"
          >
            {isEs ? 'Ver opciones' : 'See options'}
          </a>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-6 md:grid-cols-4">
          {copy.facts.map(([value, label]) => (
            <div key={value} className="flex flex-col-reverse justify-end gap-0.5">
              <dt className="text-sm leading-snug text-white/70">{label}</dt>
              <dd className="text-lg font-bold leading-tight text-white md:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
