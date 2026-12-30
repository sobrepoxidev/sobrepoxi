# SEO: pisos en general y muebles de resina y madera

**Fecha:** 2026-12-30 · **Rama:** `feat/seo-pisos-y-muebles`

**Decisión del dueño (2026-12-30):** competir en todos los tipos de piso epóxico, no solo decorativos, y entrar a fondo en mesas y muebles de resina con madera. Esto deroga la regla «no invertir más en muebles» de [`SEO-2026-10-26-PLAN-ESTRATEGICO.md`](./SEO-2026-10-26-PLAN-ESTRATEGICO.md) (§4.7 y §6). Las reglas de precio de pisos de ese documento siguen vigentes.

## Punto de partida (medido el 2026-12-30)

| Medición | Valor | Fuente |
|---|---|---|
| Clics web desde Costa Rica, 3 meses | 1.460 (24.400 impresiones, posición 4,8) | Search Console |
| `/es/industrial-epoxy-flooring` | 0 impresiones; «Descubierta: actualmente sin indexar» (también la versión `/en`) | Search Console, inspección de URL |
| `/es/resina-epoxica-para-pisos` | 9 impresiones | Search Console |
| Búsquedas con mesa, mueble, madera, comedor, escritorio, barra… desde Costa Rica | 142 impresiones, 4 clics, posición 5,9 | Search Console (parcial: Google oculta consultas) |
| Clics a WhatsApp, 20 oct – 29 dic | 310; 207 desde `/es/epoxy-floors`; 9 desde muebles y mesas | Umami en `ssh ticacode1` |
| Páginas en el índice | 116 dentro, 56 fuera | Search Console |

En Google Trends (Costa Rica, 12 meses) «porcelanato» está muy por encima de «piso epóxico», y «muebles de madera» registra volumen mientras «mesa de resina» queda por debajo de lo medible. Por eso existe la guía de porcelanato y por eso las páginas de muebles usan «madera» en el título.

## Una página dueña por búsqueda

| Búsqueda | Página | Estado |
|---|---|---|
| pisos epóxicos Costa Rica, instalación de pisos epóxicos | `/es/epoxy-floors` | Título, H1 y URL **intactos** |
| pisos epóxicos para casas, residenciales | `/es/pisos-epoxicos-residenciales` | Nueva |
| pisos epóxicos decorativos, con diseño, 3D, escarchado, mármol | `/es/pisos-epoxicos-decorativos` | Nueva |
| pisos epóxicos premium, exclusivos, de lujo | `/es/pisos-epoxicos-premium` | Nueva |
| pisos epóxicos industriales, bodegas, talleres | `/es/industrial-epoxy-flooring` | Rehecha |
| resina epóxica para pisos, porcelanato líquido | `/es/resina-epoxica-para-pisos` | Descripción corregida |
| mesas de resina, mesas río, comedor de madera con resina | `/es/mesas-de-resina-epoxica` | Nueva |
| muebles de resina y madera, alta gama, barras, escritorios | `/es/luxury-furniture` | Rehecha |
| piso epóxico o porcelanato | `/es/guias/piso-epoxico-vs-porcelanato` | Nueva |

Antes de crear otra URL, revisar que su búsqueda no tenga ya dueña en esta tabla.

## Cómo está construido

- Textos: `src/features/content/application/data/serviceLandings/` (`floors.es.ts`, `floors.en.ts`, `furniture.es.ts`, `furniture.en.ts`).
- Plantilla: `ServiceLandingPage.tsx` y `components/landing/`. Datos para Google: `Service`, `FAQPage`, `BreadcrumbList` e `ItemList`. Muebles no lleva precio.
- Cada botón de WhatsApp lleva un `ref` por posición (`<página>.hero`, `.precio`, `.datos`, `.cierre`) para saber qué parte de la página convierte.
- Fichas: `product-seo.ts` decide el título según el tipo de pieza, la página madre y las especificaciones visibles.
- Duplicados: `src/shared/seo/duplicateProducts.ts` alimenta las redirecciones, el sitemap, el catálogo y la portada.

## Datos sin respaldo que se quitaron

- 5 estrellas «(5.0)» escritas en el código de todas las tarjetas. La consulta pública a la tabla `reviews` devuelve 0 filas.
- «Certificación HACCP», FDA, OSHA, ESD S20.20, salas limpias, «10 toneladas» y «60 % menos incidentes» de la página industrial.
- Testimonios de las páginas de industria y muebles (siguen en `/es/epoxy-floors` y la portada).
- Espesores de 2,5 y 3 mm en fichas de piso, que contradecían el estándar de 5 mm.
- Leyes de Colombia, dirección en Bogotá y correo de otra marca en los textos legales.

## Confirmado por el dueño (2026-12-30)

- Los dos proyectos industriales publicados son reales: 1.200 m² en Coyol y 800 m² en zona franca.
- Los testimonios de `/es/epoxy-floors` y la portada son reales.

## Maderas en veda

El [Decreto 25700-MINAE](https://chmcostarica.go.cr/sites/default/files/Veda_Aprovechamiento_Arboles.pdf) (La Gaceta 11, 16 de enero de 1997) declara en veda total el aprovechamiento de 18 especies, entre ellas **cristóbal**, **laurel negro**, caoba, cedro real y bálsamo. Las páginas y guías ya no ofrecen cristóbal ni ronrón (este no está en la lista del decreto; se quitó por precaución). No publicar especies de esa lista sin respaldo del origen de la madera.

**Pendiente:** dos fichas todavía las nombran porque el texto vive en la base de datos: `sunset-reef-console-table` (cristóbal) y `arenal-lava-desk` (laurel negro). Cambiarlas requiere la aprobación del dueño.

## Un solo plazo de curado

Se camina a las 24 horas, uso completo entre 5 y 7 días, y el carro entra a los 7 días. Antes el sitio decía 72 horas en unas páginas y una semana en otras.

## NO VERIFICADO

- Si el decreto de veda tuvo cambios después de 1997.
- Horario: los términos dicen lunes a viernes de 8 a 6 y sábados de 9 a 2; el resto del sitio, de 8 a 5 y de 8 a 12.

## Después de publicar

1. En Search Console, pedir indexación de las seis páginas de servicio nuevas o rehechas y de la guía nueva.
2. Revisar a los 14 días que `/es/industrial-epoxy-flooring` aparezca como indexada.
3. A los 28 días comparar impresiones y clics por página desde Costa Rica, y `whatsapp_click` por `ref`.
4. **Alerta:** si `/es/epoxy-floors` pierde más de una posición en «pisos epóxicos Costa Rica» durante dos semanas, revisar primero si alguna página nueva está compitiendo por esa búsqueda.

## Velocidad

Build de producción local, 390 px, CPU 4×, red de 1,6 Mbps, sin caché: imagen principal visible entre 1,0 y 1,1 s en las páginas nuevas y 1,5 s en `/es/epoxy-floors`; CLS 0.

## Lo que Google no resuelve solo

- Reseñas en la ficha de Google: hoy tiene una, de una estrella. Es lo que más pesa en el mapa local.
- Fotos y datos de trabajos reales (medidas, cantón, plazo) para una sección de proyectos.
- Un precio «desde» para mesas. Sin cifra, las búsquedas de precio se pierden contra quien sí la publica.
- Instagram, Pinterest y Marketplace para muebles: la búsqueda de mesas de resina en Google es pequeña.
