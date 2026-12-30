import { buildWhatsAppUrl } from '@/shared/contact/whatsapp';
import { Link } from '@/shared/i18n/navigation';
import { Facebook, Instagram, Phone, Mail, Youtube, MapPin } from 'lucide-react';
import Image from 'next/image';

const SERVICE_LINKS = [
  { href: '/epoxy-floors', es: 'Instalación de pisos epóxicos', en: 'Epoxy floor installation' },
  { href: '/pisos-epoxicos-residenciales', es: 'Pisos para casas', en: 'Floors for homes' },
  { href: '/pisos-epoxicos-decorativos', es: 'Pisos decorativos', en: 'Decorative floors' },
  { href: '/pisos-epoxicos-premium', es: 'Pisos premium', en: 'Premium floors' },
  { href: '/industrial-epoxy-flooring', es: 'Pisos industriales', en: 'Industrial floors' },
  { href: '/mesas-de-resina-epoxica', es: 'Mesas de resina y madera', en: 'Resin and wood tables' },
  { href: '/luxury-furniture', es: 'Muebles a la medida', en: 'Custom furniture' },
  { href: '/guias', es: 'Guías y precios', en: 'Guides' },
];

export default function Footer({ locale }: { locale: string }) {
  return (
    <footer className="bg-[#000000] text-white py-2 px-4 border-t-4 border-gold-500">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Logo y descripción */}
          <div className="space-y-4 flex flex-col items-center">
            <div className="flex items-center">
            <Image
                src="https://jhrrachvacurxgotsvbf.supabase.co/storage/v1/object/public/products/blob-mirror/public/logo_sobrepoxi-bU2or8H7kNX2ViS8sklfTK4Nk7BENo.webp"
                alt={locale === 'es' ? "Logo SobrePoxi - Muebles de lujo y pisos epóxicos Costa Rica" : "SobrePoxi Logo - Luxury furniture and epoxy floors Costa Rica"}
                width={350}
                height={300}
                sizes="160px"
                className="w-40 h-auto"
                />
              
            </div>
            <p className="text-gray-300 text-sm text-center">
              {locale === 'es'
                ? 'Muebles de lujo y pisos epóxicos de diseño, hechos en Costa Rica'
                : 'Luxury furniture and designer epoxy floors handcrafted in Costa Rica'}
            </p>
          </div>

          {/* Servicios */}
          <nav aria-label={locale === 'es' ? 'Servicios' : 'Services'}>
            <h3 className="text-lg font-semibold mb-4 gold-gradient-bright">
              {locale === 'es' ? 'Servicios' : 'Services'}
            </h3>
            <ul>
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-gray-300 transition-colors hover:text-amber-300">
                    {locale === 'es' ? link.es : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4  gold-gradient-bright ">
              {locale === 'es' ? 'Contacto' : 'Contact'}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@sobrepoxi.com"
                  className="flex items-center text-gray-300 hover:text-gold-500 transition-colors"
                >
                  <Mail className="w-5 h-5 mr-2 text-gold-500" />
                  info@sobrepoxi.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+50685850000"
                  className="flex items-center text-gray-300 hover:text-gold-500 transition-colors"
                >
                  <Phone className="w-5 h-5 mr-2 text-gold-500" />
                  (+506) 8585-0000
                </a>
              </li>
              <li>
                <a
                  href="tel:+50688757576"
                  className="flex items-center text-gray-300 hover:text-gold-500 transition-colors"
                >
                  <Phone className="w-5 h-5 mr-2 text-gold-500" />
                  (+506) 8875-7576
                </a>
              </li>
            </ul>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4 gold-gradient-bright">
              {locale === 'es' ? 'Enlaces' : 'Links'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-gray-300 hover:gold-gradient-bright transition-colors">
                  {locale === 'es' ? 'Productos' : 'Products'}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:gold-gradient-bright transition-colors">
                  {locale === 'es' ? 'Nosotros' : 'About Us'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:gold-gradient-bright transition-colors">
                  {locale === 'es' ? 'Contacto' : 'Contact'}
                </Link>
              </li>
              <li>
                <Link href="/videos" className="text-gray-300 hover:gold-gradient-bright transition-colors">
                  {locale === 'es' ? 'Videos' : 'Videos'}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policies" className="text-gray-300 hover:gold-gradient-bright transition-colors">
                  {locale === 'es' ? 'Políticas de Privacidad' : 'Privacy Policies'}
                </Link>
              </li>
              <li>
                <Link href="/conditions-service" className="text-gray-300 hover:gold-gradient-bright transition-colors">
                  {locale === 'es' ? 'Términos de Servicio' : 'Terms of Service'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Redes sociales */}
          <div>
            <h3 className="text-lg font-semibold mb-4 gold-gradient-bright">
              {locale === 'es' ? 'Síguenos' : 'Follow Us'}
            </h3>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.facebook.com/share/14EpJLUsXwc/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#3b5998] hover:bg-[#4c70ba] p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/sobrepoxi?igsh=MTZzd2ljaXNwbWVzaA=="
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 p-2 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@sobrepoxi3?_t=ZM-8xiKO9MHzEe&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black hover:bg-gray-800 p-2 rounded-full transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7.93a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04.64z" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@sobrepoxi"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff0000] hover:bg-[#cc0000] p-2 rounded-full transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={buildWhatsAppUrl('Hola SobrePoxi, quiero cotizar un piso epóxico', 'footer')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#128C7E] p-2 rounded-full transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
                </svg>
              </a>
            </div>
            
            {/* Dirección de la empresa */}
            <div className="mt-6 pt-4 border-t border-gray-700">
              <div className="flex items-start text-gray-300 text-sm">
                <MapPin className="w-4 h-4 mr-2 text-gold-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="leading-relaxed">
                    Centro Comercial Velasuma,<br />
                    2da. Planta local No. 9<br />
                    San Isidro Downtown<br />
                    Vásquez de Coronado, San Isidro, <br />
                   San José, Costa Rica
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="border-t border-gray-700 mt-12 pt-6 text-center">
          <p className="text-gray-400 text-sm mb-2">
            © {new Date().getFullYear()} SobrePoxi. {locale === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}
          </p>
          <p className="text-gray-400 text-sm">
            {locale === 'es' ? 'Sitio desarrollado por' : 'Website developed by'}{' '}
            <a
              href="https://www.aisolutionscr.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-gold-500 transition-colors"
            >
              AI Solutions
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}
