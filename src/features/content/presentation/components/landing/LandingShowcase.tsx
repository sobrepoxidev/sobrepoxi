import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { LandingCase, LandingCopy, LandingLocale, LandingOption } from '../../../application/data/serviceLandings';

export function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8 max-w-2xl md:mb-10">
      <h2 className="text-balance text-3xl font-bold leading-tight text-white md:text-4xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-white/70">{sub}</p>}
    </div>
  );
}

export function LandingIntro({ intro }: Pick<LandingCopy, 'intro'>) {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-[2fr_3fr] md:gap-14">
        <h2 className="svl-serif text-balance text-3xl italic leading-tight text-white md:text-4xl">{intro.heading}</h2>
        <div className="space-y-4 text-lg leading-relaxed text-white/75">
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function OptionBody({ option, isLink }: { option: LandingOption; isLink: boolean }) {
  return (
    <>
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl sm:aspect-[4/3] sm:w-full">
        <Image
          src={option.image}
          alt={option.alt}
          fill
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 370px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="min-w-0">
        <h3 className="flex items-start justify-between gap-3 text-lg font-semibold leading-snug text-white">
          {option.name}
          {isLink && (
            <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-amber-300 transition-transform group-hover:translate-x-0.5" />
          )}
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{option.text}</p>
      </div>
    </>
  );
}

export function LandingOptions({ options, locale }: Pick<LandingCopy, 'options'> & { locale: LandingLocale }) {
  const layout = 'group flex items-start gap-4 sm:flex-col sm:items-stretch';
  // Four items read better in two columns; six or eight fill three or four.
  const columns = options.items.length === 6 ? 'lg:grid-cols-3' : options.items.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-4';

  return (
    <section id="opciones" className="scroll-mt-28 bg-[#12100e] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title={options.heading} sub={options.sub} />
        <ul className={`grid gap-x-6 gap-y-7 sm:grid-cols-2 sm:gap-y-10 ${columns}`}>
          {options.items.map((option) => (
            <li key={option.name}>
              {option.href ? (
                <Link href={`/${locale}${option.href}`} className={layout}>
                  <OptionBody option={option} isLink />
                </Link>
              ) : (
                <div className={layout}>
                  <OptionBody option={option} isLink={false} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PhotoCase({ item, locale }: { item: LandingCase; locale: LandingLocale }) {
  if (!item.photo) return null;
  const body = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image
          src={item.photo.src}
          alt={item.photo.alt}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <p className="mt-4 text-sm font-semibold text-amber-300">{item.tag}</p>
      <h3 className="mt-0.5 flex items-center gap-2 text-xl font-semibold text-white">
        {item.name}
        {item.href && (
          <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-amber-300 transition-transform group-hover:translate-x-0.5" />
        )}
      </h3>
      <p className="mt-1.5 leading-relaxed text-white/70">{item.text}</p>
    </>
  );
  return item.href ? (
    <Link href={`/${locale}${item.href}`} className="group block">
      {body}
    </Link>
  ) : (
    <article>{body}</article>
  );
}

export function LandingCases({ cases, locale }: { cases: NonNullable<LandingCopy['cases']>; locale: LandingLocale }) {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title={cases.heading} sub={cases.sub} />
        <div className="grid gap-8 md:grid-cols-2">
          {cases.items.map((item) =>
            item.photo ? (
              <PhotoCase key={item.name} item={item} locale={locale} />
            ) : (
              <article key={item.name} className="border-t border-amber-300/40 pt-5">
                <p className="text-4xl font-extrabold tracking-tight text-amber-300">{item.tag}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{item.name}</h3>
                <p className="mt-1.5 leading-relaxed text-white/70">{item.text}</p>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
