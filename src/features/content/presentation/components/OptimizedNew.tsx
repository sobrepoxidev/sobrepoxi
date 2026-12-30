'use client';

import { buildWhatsAppUrl } from '@/shared/contact/whatsapp';
import React from 'react';
import Image from 'next/image';
import { ProductsProvider, OptimizedGridSection } from '@/features/products';
import type { Database } from '@/shared/types/database';
import { Link } from '@/shared/i18n/navigation';
import { useLocale } from 'next-intl';
import {
  ArrowRight,
  Star,
  Shield,
  Award,
  Zap,
  Hammer,
  Home,
  Sparkles,
  Factory,
  Gem,
  TreePine,
  Phone,
  ChevronRight,
  Quote,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

type Product = Database['products'];
type Category = Database['categories'];

interface OptimizedNewHomeProps {
  initialCategories?: Category[];
  initialProducts?: Product[];
  locale?: string;
}

/* =========================================================================
 * HERO SECTION — Full viewport, visually striking
 * ========================================================================= */
function HeroSection({ locale }: { locale: string }) {
  const t = {
    es: {
      badge: 'Costa Rica',
      headline: 'Pisos Epóxicos &',
      headlineAccent: 'Muebles de Lujo',
      sub: 'Transformamos espacios con acabados de clase mundial. Desde pisos industriales de alto rendimiento hasta muebles artesanales con resina y madera.',
      cta1: 'Cotizar Proyecto',
      cta2: 'Ver Productos',
      stat1: '₡75–96 mil',
      stat1Label: 'm² instalado',
      stat2: '5 mm',
      stat2Label: 'Espesor',
      stat3: 'IVA',
      stat3Label: 'Incluido',
      stat4: 'A medida',
      stat4Label: 'Muebles',
    },
    en: {
      badge: 'Costa Rica',
      headline: 'Epoxy Floors &',
      headlineAccent: 'Luxury Furniture',
      sub: 'We transform spaces with world-class finishes. From high-performance industrial floors to artisan resin and wood furniture.',
      cta1: 'Get a Quote',
      cta2: 'View Products',
      stat1: '₡75–96k',
      stat1Label: 'Per m² installed',
      stat2: '5 mm',
      stat2Label: 'Thickness',
      stat3: 'VAT',
      stat3Label: 'Included',
      stat4: 'Custom',
      stat4Label: 'Furniture',
    },
  };
  const c = t[locale as 'es' | 'en'] || t.es;

  return (
    <section className="relative min-h-[80vh] flex items-start overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-transparent to-transparent" />
      <div className="absolute top-0 right-0 w-[60%] h-full opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(212, 175, 55, 0.4) 0%, transparent 50%)',
        }}
      />
      {/* Decorative grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left — Text */}
          <div className="space-y-5 sm:space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-500/20 rounded-full px-4 py-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs font-medium text-amber-400 tracking-wide uppercase">
                {c.badge}
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl 2xl:text-6xl font-black leading-[1.1] tracking-tight text-white">
                {c.headline}
                <br />
                <span className="gold-gradient-bright">{c.headlineAccent}</span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-400 max-w-lg leading-relaxed">
              {c.sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href={buildWhatsAppUrl('Hola SobrePoxi, quiero cotizar un proyecto', 'inicio')}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 bg-gold-gradient text-black font-bold px-6 py-3.5 rounded-xl hover:shadow-lg hover:shadow-amber-500/20 transition-all text-sm sm:text-base"
              >
                <Phone className="w-4 h-4" />
                {c.cta1}
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all text-sm sm:text-base"
              >
                {c.cta2}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-4 gap-3 pt-4 border-t border-white/10">
              {[
                { value: c.stat1, label: c.stat1Label },
                { value: c.stat2, label: c.stat2Label },
                { value: c.stat3, label: c.stat3Label },
                { value: c.stat4, label: c.stat4Label },
              ].map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1">
                    <span className="text-xl sm:text-2xl font-black text-white">{stat.value}</span>
                  </div>
                  <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual grid */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-3 max-w-[480px] 2xl:max-w-[520px] mx-auto">
              <div className="space-y-3">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src="https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/web-v2/industrial-floor.webp"
                    alt="Industrial epoxy floor"
                    fill
                    className="object-cover"
                    sizes="25vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-semibold text-amber-400 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {locale === 'es' ? 'Pisos Industriales' : 'Industrial Floors'}
                    </span>
                  </div>
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src="/artesanal1.webp"
                    alt="Artisan working"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-semibold text-amber-400 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {locale === 'es' ? 'Artesanal' : 'Handcrafted'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-6">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src="https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/web-v2/luxury-floor.webp"
                    alt="Luxury epoxy floor"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-semibold text-amber-400 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {locale === 'es' ? 'Pisos de Lujo' : 'Luxury Floors'}
                    </span>
                  </div>
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src="/mesariomain.webp"
                    alt="Luxury furniture"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-semibold text-amber-400 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {locale === 'es' ? 'Muebles de Lujo' : 'Luxury Furniture'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Glow effect behind grid */}
            <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent rounded-3xl -z-10 blur-2xl" />
          </div>

          {/* Mobile hero image */}
          <div className="relative lg:hidden -mx-4">
            <div className="grid grid-cols-3 gap-2 px-4">
              {[
                { src: 'https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/web-v2/industrial-floor.webp', label: locale === 'es' ? 'Industrial' : 'Industrial' },
                { src: 'https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/web-v2/luxury-floor.webp', label: locale === 'es' ? 'Lujo' : 'Luxury' },
                { src: 'https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/web-v2/muebles-banner.webp', label: locale === 'es' ? 'Muebles' : 'Furniture' },
              ].map((img, i) => (
                <div key={i} className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/5">
                  <Image src={img.src} alt={img.label} fill className="object-cover" sizes="33vw" priority={i === 0} unoptimized={img.src.startsWith('http')} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-amber-400 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">{img.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WEB_V2 = 'https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/web-v2';

const SERVICES_ES = [
  { icon: Home, title: 'Pisos epóxicos para casas', desc: 'Sala, cocina, baño, terraza y cochera en una sola superficie sin juntas.', href: '/pisos-epoxicos-residenciales', img: `${WEB_V2}/luxury-floor.webp`, tag: 'Residencial' },
  { icon: Sparkles, title: 'Pisos epóxicos decorativos', desc: 'Metálicos, efecto mármol, sparkle, escamas y 3D, en los colores de tu proyecto.', href: '/pisos-epoxicos-decorativos', img: `${WEB_V2}/pisob1.webp`, tag: 'Diseño' },
  { icon: Gem, title: 'Pisos epóxicos premium', desc: 'Para residencias de alta gama, hoteles y showrooms, con muestra previa.', href: '/pisos-epoxicos-premium', img: `${WEB_V2}/pisog1.webp`, tag: 'Exclusivo' },
  { icon: Factory, title: 'Pisos epóxicos industriales', desc: 'Bodegas, plantas, talleres y comercios. Por etapas, sin detener la operación.', href: '/industrial-epoxy-flooring', img: `${WEB_V2}/industrial-floor.webp`, tag: 'Industrial' },
  { icon: TreePine, title: 'Mesas de resina y madera', desc: 'Mesas río, comedores y mesas de centro hechas a tu medida.', href: '/mesas-de-resina-epoxica', img: `${WEB_V2}/muebles-banner.webp`, tag: 'Mesas río' },
  { icon: Hammer, title: 'Muebles de alta gama', desc: 'Barras, escritorios, islas, consolas y cabeceras en madera maciza con resina.', href: '/luxury-furniture', img: '/main2.webp', tag: 'A la medida' },
];

const SERVICES_EN: typeof SERVICES_ES = [
  { icon: Home, title: 'Epoxy floors for homes', desc: 'Living room, kitchen, bathroom, terrace and garage in one seamless surface.', href: '/pisos-epoxicos-residenciales', img: `${WEB_V2}/luxury-floor.webp`, tag: 'Residential' },
  { icon: Sparkles, title: 'Decorative epoxy floors', desc: 'Metallic, marble effect, sparkle, flakes and 3D, in the color you choose.', href: '/pisos-epoxicos-decorativos', img: `${WEB_V2}/pisob1.webp`, tag: 'Design' },
  { icon: Gem, title: 'Premium epoxy floors', desc: 'For high-end residences, hotels and showrooms, with a sample first.', href: '/pisos-epoxicos-premium', img: `${WEB_V2}/pisog1.webp`, tag: 'Exclusive' },
  { icon: Factory, title: 'Industrial epoxy floors', desc: 'Warehouses, plants, workshops and shops. In stages, without stopping work.', href: '/industrial-epoxy-flooring', img: `${WEB_V2}/industrial-floor.webp`, tag: 'Industrial' },
  { icon: TreePine, title: 'Resin and wood tables', desc: 'River tables, dining tables and coffee tables made to measure.', href: '/mesas-de-resina-epoxica', img: `${WEB_V2}/muebles-banner.webp`, tag: 'River tables' },
  { icon: Hammer, title: 'High-end furniture', desc: 'Bars, desks, islands, consoles and headboards in solid wood and resin.', href: '/luxury-furniture', img: '/main2.webp', tag: 'Custom' },
];

/* =========================================================================
 * SERVICES SECTION — one card per search family
 * ========================================================================= */
function ServicesSection({ locale }: { locale: string }) {
  const services = locale === 'es' ? SERVICES_ES : SERVICES_EN;

  return (
    <section className="py-16 sm:py-20 bg-[#0e0e0e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-[0.2em]">
            {locale === 'es' ? 'Nuestras Divisiones' : 'Our Divisions'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-white">
            {locale === 'es' ? 'Soluciones Especializadas' : 'Specialized Solutions'}
          </h2>
          <div className="mt-4 w-16 h-1 bg-gold-gradient mx-auto rounded-full" />
        </div>

        {/* The installation page brings most of the organic clicks: it keeps a
            visible link of its own, above the cards by type. */}
        <Link
          href="/epoxy-floors"
          className="group mb-4 flex min-h-20 flex-col justify-between gap-3 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-[#1f1a10] to-[#1a1a1a] p-5 transition-colors hover:border-amber-400 sm:mb-6 sm:flex-row sm:items-center sm:p-6"
        >
          <span>
            <span className="block text-lg font-bold text-white sm:text-xl">
              {locale === 'es' ? 'Instalación de pisos epóxicos en Costa Rica' : 'Epoxy floor installation in Costa Rica'}
            </span>
            <span className="mt-1 block text-sm text-gray-400">
              {locale === 'es' ? 'Precio por m², tipos, proceso y preguntas frecuentes.' : 'Price per m², types, process and frequently asked questions.'}
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-amber-400">
            {locale === 'es' ? 'Ver el servicio' : 'See the service'}
            <ChevronRight aria-hidden className="h-4 w-4" />
          </span>
        </Link>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((svc, i) => (
            <Link
              key={i}
              href={svc.href}
              className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5 hover:border-amber-500/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src={svc.img}
                  alt={svc.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold text-amber-400 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-wider border border-amber-500/20">
                    {svc.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-1 flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center shrink-0">
                    <svc.icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors leading-tight">
                    {svc.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {svc.desc}
                </p>
                <div className="mt-auto flex items-center gap-1 text-sm font-semibold text-amber-400 group-hover:gap-2 transition-all">
                  {locale === 'es' ? 'Explorar' : 'Explore'}
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
 * WHY CHOOSE US — Value propositions
 * ========================================================================= */
function WhyChooseUsSection({ locale }: { locale: string }) {
  const features = locale === 'es'
    ? [
        { icon: Shield, title: 'Precio Claro', desc: '₡75.000–₡96.100 por m² instalado, IVA incluido. El total se confirma en la visita.' },
        { icon: Award, title: 'Calidad Premium', desc: 'Materiales importados de primera calidad y acabados impecables.' },
        { icon: Zap, title: 'Instalación Rápida', desc: 'Equipos especializados que minimizan tiempos de ejecución.' },
        { icon: Hammer, title: 'A Tu Medida', desc: 'Cada proyecto es único. Diseñamos según tus necesidades exactas.' },
        { icon: Sparkles, title: 'Diseño Exclusivo', desc: 'Efectos únicos: 3D, metálico, mármol, espejo y más.' },
        { icon: CheckCircle2, title: 'Hecho en Costa Rica', desc: 'Fabricamos e instalamos con nuestro propio equipo en Costa Rica.' },
      ]
    : [
        { icon: Shield, title: 'Clear Pricing', desc: '₡75,000–₡96,100 per m² installed, VAT included. The total is confirmed at the site visit.' },
        { icon: Award, title: 'Premium Quality', desc: 'First-class imported materials and flawless finishes.' },
        { icon: Zap, title: 'Fast Installation', desc: 'Specialized teams that minimize execution times.' },
        { icon: Hammer, title: 'Custom Made', desc: 'Every project is unique. We design to your exact needs.' },
        { icon: Sparkles, title: 'Exclusive Design', desc: 'Unique effects: 3D, metallic, marble, mirror and more.' },
        { icon: CheckCircle2, title: 'Made in Costa Rica', desc: 'We build and install with our own team in Costa Rica.' },
      ];

  return (
    <section className="py-16 sm:py-20 bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-[0.2em]">
            {locale === 'es' ? 'Por qué elegirnos' : 'Why Choose Us'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-white">
            {locale === 'es' ? 'La Diferencia SobrePoxi' : 'The SobrePoxi Difference'}
          </h2>
          <div className="mt-4 w-16 h-1 bg-gold-gradient mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-4 sm:p-6 rounded-xl bg-[#1a1a1a] border border-white/5 hover:border-amber-500/20 transition-all duration-300"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-400/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-amber-400/20 transition-colors">
                <f.icon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1 sm:mb-2">{f.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
 * TESTIMONIALS SECTION
 * ========================================================================= */
function TestimonialsSection({ locale }: { locale: string }) {
  const testimonials = locale === 'es'
    ? [
        {
          name: 'Carlos Méndez',
          role: 'Gerente de Planta, Zona Franca',
          text: 'El piso epóxico industrial que nos instalaron superó todas las expectativas. Resistente, fácil de limpiar y con un acabado profesional impecable.',
          rating: 5,
        },
        {
          name: 'María Fernanda Solís',
          role: 'Arquitecta de Interiores',
          text: 'He recomendado SobrePoxi a varios de mis clientes. El efecto mármol que logran es espectacular, y la atención al detalle es algo que valoro muchísimo.',
          rating: 5,
        },
        {
          name: 'Roberto Álvarez',
          role: 'Propietario de Restaurante',
          text: 'La mesa river table que nos diseñaron se convirtió en la pieza central del restaurante. Los clientes siempre preguntan por ella. Arte funcional de primera.',
          rating: 5,
        },
      ]
    : [
        {
          name: 'Carlos Méndez',
          role: 'Plant Manager, Free Trade Zone',
          text: 'The industrial epoxy floor they installed exceeded all expectations. Resistant, easy to clean, and with a flawless professional finish.',
          rating: 5,
        },
        {
          name: 'María Fernanda Solís',
          role: 'Interior Architect',
          text: "I've recommended SobrePoxi to several clients. The marble effect they achieve is spectacular, and their attention to detail is something I truly value.",
          rating: 5,
        },
        {
          name: 'Roberto Álvarez',
          role: 'Restaurant Owner',
          text: 'The river table they designed became the centerpiece of the restaurant. Customers always ask about it. First-class functional art.',
          rating: 5,
        },
      ];

  return (
    <section className="py-16 sm:py-20 bg-[#0e0e0e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-[0.2em]">
            {locale === 'es' ? 'Testimonios' : 'Testimonials'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-white">
            {locale === 'es' ? 'Lo Que Dicen Nuestros Clientes' : 'What Our Clients Say'}
          </h2>
          <div className="mt-4 w-16 h-1 bg-gold-gradient mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-white/5"
            >
              <Quote className="w-8 h-8 text-amber-400/20 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-amber-400">{t.name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
 * FINAL CTA SECTION
 * ========================================================================= */
function FinalCTASection({ locale }: { locale: string }) {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 via-transparent to-amber-900/10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
          {locale === 'es'
            ? 'Transformemos Tu Espacio'
            : "Let's Transform Your Space"}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-xl mx-auto">
          {locale === 'es'
            ? 'Cuéntanos sobre tu proyecto y recibe una cotización personalizada. Sin compromiso.'
            : 'Tell us about your project and receive a personalized quote. No commitment.'}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={buildWhatsAppUrl('Hola SobrePoxi, quiero cotizar un proyecto', 'inicio')}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 bg-gold-gradient text-black font-bold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-amber-500/20 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
            </svg>
            WhatsApp
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-all"
          >
            {locale === 'es' ? 'Formulario de Contacto' : 'Contact Form'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
 * PRODUCT CATEGORIES LABEL — section header for the grid
 * ========================================================================= */
function ProductsHeader({ locale }: { locale: string }) {
  return (
    <div className="pt-14 sm:pt-18 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-[0.2em]">
            {locale === 'es' ? 'Tienda' : 'Shop'}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black text-white">
            {locale === 'es' ? 'Explora por Categoría' : 'Explore by Category'}
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
        >
          {locale === 'es' ? 'Ver todo' : 'View all'}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="mt-3 w-16 h-1 bg-gold-gradient rounded-full" />
    </div>
  );
}

/* =========================================================================
 * TRUST MARQUEE — scrolling keywords
 * ========================================================================= */
function TrustMarquee({ locale }: { locale: string }) {
  const items = locale === 'es'
    ? ['Pisos Epóxicos', 'Muebles de Lujo', 'River Tables', 'Pisos Industriales', 'Diseño 3D', 'Resina Epóxica', 'Hecho en Costa Rica', 'A Tu Medida']
    : ['Epoxy Floors', 'Luxury Furniture', 'River Tables', 'Industrial Floors', '3D Design', 'Epoxy Resin', 'Made in Costa Rica', 'Custom Made'];

  const row = items.map((item, i) => (
    <span key={i} className="flex items-center gap-4 shrink-0">
      <span className="text-sm sm:text-base font-semibold text-white/60 uppercase tracking-widest whitespace-nowrap">
        {item}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400/50 shrink-0" />
    </span>
  ));

  return (
    <div className="relative bg-[#0e0e0e] border-y border-white/5 py-4 overflow-hidden">
      <div className="flex gap-4 animate-marquee">
        {row}{row}{row}
      </div>
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0e0e0e] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0e0e0e] to-transparent z-10" />
    </div>
  );
}

/* =========================================================================
 * PROCESS SECTION — How we work
 * ========================================================================= */
function ProcessSection({ locale }: { locale: string }) {
  const steps = locale === 'es'
    ? [
        { num: '01', title: 'Consulta', desc: 'Nos cuentas tu visión. Evaluamos el espacio y definimos objetivos juntos.' },
        { num: '02', title: 'Diseño', desc: 'Creamos propuestas de diseño, selección de materiales y presupuesto detallado.' },
        { num: '03', title: 'Ejecución', desc: 'Nuestro equipo ejecuta con precisión, respetando tiempos y estándares.' },
        { num: '04', title: 'Entrega', desc: 'Verificamos cada detalle y entregamos un resultado que supera expectativas.' },
      ]
    : [
        { num: '01', title: 'Consultation', desc: 'Share your vision. We evaluate the space and define goals together.' },
        { num: '02', title: 'Design', desc: 'We create design proposals, material selection and detailed budgets.' },
        { num: '03', title: 'Execution', desc: 'Our team executes with precision, respecting timelines and standards.' },
        { num: '04', title: 'Delivery', desc: 'We verify every detail and deliver results that exceed expectations.' },
      ];

  return (
    <section className="py-16 sm:py-20 bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-[0.2em]">
            {locale === 'es' ? 'Nuestro Proceso' : 'Our Process'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-white">
            {locale === 'es' ? 'De la Idea a la Realidad' : 'From Idea to Reality'}
          </h2>
          <div className="mt-4 w-16 h-1 bg-gold-gradient mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector line (hidden on first, visible between) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+24px)] right-0 h-px bg-gradient-to-r from-amber-500/30 to-transparent -translate-x-0" style={{ width: 'calc(100% - 24px)' }} />
              )}
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-400/10 border border-amber-500/20 mb-4 group-hover:bg-amber-400/20 transition-colors">
                  <span className="text-lg sm:text-xl font-black text-amber-400">{step.num}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
 * MAIN CONTENT ORCHESTRATOR
 * ========================================================================= */
function OptimizedNewHomeContent({ locale }: { locale?: string }) {
  const hookLocale = useLocale();
  const resolvedLocale = locale || hookLocale;

  return (
    <div className="bg-[#121212]">
      {/* 1. Hero — Full viewport, memorable */}
      <HeroSection locale={resolvedLocale} />

      {/* 2. Trust marquee */}
      <TrustMarquee locale={resolvedLocale} />

      {/* 3. Services */}
      <ServicesSection locale={resolvedLocale} />

      {/* 4. Products by category */}
      <section className="bg-[#121212] pb-8">
        <ProductsHeader locale={resolvedLocale} />
        <div className="max-w-7xl mx-auto">
          <OptimizedGridSection />
        </div>
      </section>

      {/* 5. Why choose us */}
      <WhyChooseUsSection locale={resolvedLocale} />

      {/* 6. Process */}
      <ProcessSection locale={resolvedLocale} />

      {/* 7. Testimonials */}
      <TestimonialsSection locale={resolvedLocale} />

      {/* 8. Final CTA */}
      <FinalCTASection locale={resolvedLocale} />
    </div>
  );
}

export default function OptimizedNewHome({
  initialCategories = [],
  initialProducts = [],
  locale,
}: OptimizedNewHomeProps) {
  return (
    <ProductsProvider initialCategories={initialCategories} initialProducts={initialProducts}>
      <OptimizedNewHomeContent locale={locale} />
    </ProductsProvider>
  );
}