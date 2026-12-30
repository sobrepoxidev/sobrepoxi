import Link from 'next/link';
import { ArrowRight, Check, Phone, Plus } from 'lucide-react';
import type { LandingCopy, LandingLocale } from '../../../application/data/serviceLandings';
import { SectionHeading } from './LandingShowcase';

const QUOTE_BUTTON =
  'bg-gold-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-7 font-semibold text-black transition-opacity hover:opacity-90';

export function LandingTable({ table }: Pick<LandingCopy, 'table'>) {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title={table.heading} sub={table.sub} />
        <div className="-mx-5 overflow-x-auto px-5" tabIndex={0} role="region" aria-label={table.heading}>
          <table className={`w-full border-collapse text-left text-[15px] md:text-base ${table.columns.length > 3 ? 'min-w-[640px]' : ''}`}>
            <thead>
              <tr className="border-b border-amber-300/50">
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="py-3 pr-4 align-bottom text-sm font-semibold text-amber-300 last:pr-0 md:pr-6">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map(([first, ...rest]) => (
                <tr key={first} className="border-b border-white/10 align-top">
                  <th scope="row" className="py-4 pr-4 font-semibold text-white md:pr-6">{first}</th>
                  {rest.map((cell, index) => (
                    <td key={table.columns[index + 1]} className="py-4 pr-4 leading-relaxed text-white/75 last:pr-0 md:pr-6">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function LandingPricing({
  pricing,
  locale,
  quoteHref,
  showCalculator,
}: Pick<LandingCopy, 'pricing'> & { locale: LandingLocale; quoteHref: string; showCalculator: boolean }) {
  const isEs = locale === 'es';

  return (
    <section id="precio" className="scroll-mt-28 bg-[#12100e] py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[2fr_3fr] md:gap-14">
        <div>
          <h2 className="text-balance text-3xl font-bold leading-tight text-white md:text-4xl">{pricing.heading}</h2>
          <p className="mt-4 leading-relaxed text-white/80">{pricing.sub}</p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <a href={quoteHref} target="_blank" rel="noopener noreferrer" className={QUOTE_BUTTON}>
              {isEs ? 'Pedir mi cotización' : 'Request my quote'}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
            {showCalculator && (
              <Link
                href={`/${locale}/resina-epoxica-para-pisos#calculadora`}
                className="inline-flex min-h-11 items-center gap-1.5 font-medium text-amber-300 underline-offset-4 hover:underline"
              >
                {isEs ? 'Usar la calculadora por m²' : 'Use the per-m² calculator'}
              </Link>
            )}
          </div>
        </div>
        <dl className="border-t border-white/15">
          {pricing.items.map(([name, text]) => (
            <div key={name} className="border-b border-white/15 py-5">
              <dt className="text-lg font-semibold text-white">{name}</dt>
              <dd className="mt-1 leading-relaxed text-white/70">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function LandingSteps({ steps }: Pick<LandingCopy, 'steps'>) {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title={steps.heading} />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.items.map(([name, text], index) => (
            <li key={name}>
              <span aria-hidden className="svl-serif gold-gradient-bright text-4xl italic">{index + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-white">{name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function LandingBrief({ brief, locale, quoteHref }: Pick<LandingCopy, 'brief'> & { locale: LandingLocale; quoteHref: string }) {
  return (
    <section className="px-5">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-amber-300/25 bg-[#17130d] px-6 py-9 md:grid-cols-2 md:gap-14 md:px-12 md:py-12">
        <div>
          <h2 className="text-balance text-2xl font-bold leading-tight text-white md:text-3xl">{brief.heading}</h2>
          <p className="mt-3 leading-relaxed text-white/75">{brief.sub}</p>
          <a href={quoteHref} target="_blank" rel="noopener noreferrer" className={`${QUOTE_BUTTON} mt-6`}>
            {locale === 'es' ? 'Enviar por WhatsApp' : 'Send on WhatsApp'}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        </div>
        <ul className="space-y-3.5">
          {brief.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-white/85">
              <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-amber-300" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LandingFaq({ faqs, locale }: Pick<LandingCopy, 'faqs'> & { locale: LandingLocale }) {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
          {locale === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'}
        </h2>
        {faqs.map((faq, index) => (
          <details key={faq.question} open={index === 0} className="group border-b border-white/15">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
              <h3 className="text-base md:text-lg">{faq.question}</h3>
              <Plus aria-hidden className="h-5 w-5 shrink-0 text-amber-300 transition-transform group-open:rotate-45" />
            </summary>
            <p className="pb-5 leading-relaxed text-white/75">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function LandingRelated({ related, locale }: Pick<LandingCopy, 'related'> & { locale: LandingLocale }) {
  return (
    <nav aria-label={related.heading} className="bg-[#12100e] py-14">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-5 text-2xl font-bold text-white">{related.heading}</h2>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {related.items.map((item) => (
            <li key={item.href} className="border-b border-white/10">
              <Link href={`/${locale}${item.href}`} className="group flex min-h-16 items-center justify-between gap-4 py-3">
                <span>
                  <span className="block font-semibold text-white group-hover:text-amber-300">{item.label}</span>
                  <span className="block text-sm text-white/60">{item.note}</span>
                </span>
                <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-amber-300" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function LandingFinal({ final, locale, quoteHref }: Pick<LandingCopy, 'final'> & { locale: LandingLocale; quoteHref: string }) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-balance">
          <span className="svl-serif block text-3xl italic text-white md:text-4xl">{final.lead}</span>
          <span className="gold-gradient-bright block text-4xl font-extrabold tracking-tight md:text-6xl">{final.main}</span>
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">{final.sub}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={quoteHref} target="_blank" rel="noopener noreferrer" className={QUOTE_BUTTON}>
            {locale === 'es' ? 'Cotizar por WhatsApp' : 'Get a quote on WhatsApp'}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
          <a href="tel:+50685850000" className="inline-flex min-h-11 items-center gap-2 font-medium text-white/85 hover:text-white">
            <Phone aria-hidden className="h-4 w-4" />
            +506 8585 0000
          </a>
        </div>
      </div>
    </section>
  );
}
