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

Las dos fichas que las nombraban (`sunset-reef-console-table` y `arenal-lava-desk`) se corrigieron en la base de datos y en `scripts/catalog/a-pedido.json` el 2026-12-30, con permiso del dueño: ahora describen el tono de la madera y aclaran que la especie se escoge al cotizar.

## Piezas reales del taller

Dos piezas que Mauricio mandó por WhatsApp entre octubre y noviembre de 2026, cargadas el 2026-12-30 con `scripts/catalog/load-piezas-taller.mjs` (datos en `piezas-taller.json`, medios en `products/taller/<slug>/v1/`):

| Pieza | Ficha | Qué muestra |
|---|---|---|
| Escritorio Cascada | `/product/waterfall-cove-slab-table` (id 32) | 130 × 60 cm; un solo tablón con cascada y poza azul, cangrejo, caleta de arena y alacrán; 8 fotos y video del proceso |
| Mesa Playa | `/product/beach-shore-resin-table` (id 33) | 2 × 1 m; mar, olas de espuma, orilla de arena real con conchas y estrella de mar; 6 fotos y reel |

Salen también en `/mesas-de-resina-epoxica`, en «Dos piezas que salieron de nuestro taller». Las fotos se retocaron en nitidez, luz y fondo, y cada una se comparó con su original para que la pieza no cambiara. Se descartaron los retoques que inventaban algo (un borde de madera y vetas de mármol que no existen). Los originales están en `../sobrepoxi-contenido/taller` y `../sobrepoxi-contenido/mesa-playa`.

Se publicó primero como «Mesa Cascada»; don Mauricio aclaró por audio el mismo día que es un escritorio de 60 × 130 y que la cascada tiene unas 2 pulgadas de profundidad. La dirección de la página se mantuvo.

Escritorio Cascada: guanacaste, en una pieza que trajo el cliente. Don Mauricio cree que podría ser cenízaro, pero autorizó publicarla como guanacaste con esa salvedad (2026-12-30). La medida de la Mesa Playa sale de `mesa-playa/clasificacion.md` y del reel aprobado.

## Un solo plazo de curado

Se camina a las 24 horas, uso completo entre 5 y 7 días, y el carro entra a los 7 días. Antes el sitio decía 72 horas en unas páginas y una semana en otras.

## NO VERIFICADO

- Si el decreto de veda tuvo cambios después de 1997.
- Horario: 24 horas, todos los días, por chat; visitas al taller coordinadas. Lo aclararon don Mauricio («es 24 horas») y Bryam la noche del 2026-12-30. Reemplaza el «lunes a sábado de 8 a 6». Fuente única en el código: `src/shared/contact/hours.ts`.

## Publicación

Publicado en sobrepoxi.com el 2026-12-30 (antes corría `14d5d7d`). Auditoría contra el sitio en vivo: 143 páginas en el mapa del sitio, 0 problemas, 0 enlaces rotos, sin desborde horizontal ni imágenes rotas en celular y escritorio. También se corrigió el encabezado de la portada, que se salía de la pantalla a 1024 px de ancho.

Las direcciones inventadas con punto (`/foo.txt`, `/wp-login.php`) respondían 200 con los datos de la portada e «index, follow»; ahora dan 404 por una regla `afterFiles` en `next.config.ts`. Era la causa del error «Invalid locale» del registro del servidor (más de 1.500 veces).

Pedidos a Google el 2026-12-30 (Search Console, cuenta dueña de la propiedad):

- Mapa del sitio reenviado: leído el mismo día, «Correcto», pasó de 138 a 143 páginas.
- Indexación solicitada y aceptada para 11 páginas en español: industrial, residenciales, decorativos, premium, mesas, muebles, guía de porcelanato, portada, `/es/epoxy-floors`, Escritorio Cascada y Mesa Playa.
- El catálogo (`/es/products`) quedó fuera por el cupo diario; ya estaba indexado. Se reintentó a las 9 p. m. del mismo día: «Cuota superada».
- Antes del pedido, las cinco páginas de servicio nuevas o sin indexar y la guía figuraban como «Google no reconoce esta URL». El pedido no garantiza que Google las indexe ni en qué posición.

## Después de publicar

1. Pedir la indexación de `/es/products` cuando se renueve el cupo diario de Search Console.
2. Revisar a los 14 días (13 de enero de 2027) que `/es/industrial-epoxy-flooring` aparezca como indexada.
3. A los 28 días (27 de enero de 2027) comparar impresiones y clics por página desde Costa Rica, y `whatsapp_click` por `ref`.
4. **Alerta:** si `/es/epoxy-floors` pierde más de una posición en «pisos epóxicos Costa Rica» durante dos semanas, revisar primero si alguna página nueva está compitiendo por esa búsqueda.

## Velocidad

Build de producción local, 390 px, CPU 4×, red de 1,6 Mbps, sin caché: imagen principal visible entre 1,0 y 1,1 s en las páginas nuevas y 1,5 s en `/es/epoxy-floors`; CLS 0.

## Fotos repetidas y rotas (2026-12-30, noche)

- Bryam vio la misma foto dos veces seguidas en `/es/epoxy-floors`. Se cambió la primera por la sala con piso de mármol, y se quitó la misma repetición en la portada, industriales, premium y «Nosotros».
- `beige-gold-epoxy-floor/1.webp` ya no existe en Supabase y salía rota en las cinco páginas por provincia: reemplazada.
- Descripciones falsas corregidas: un baño figuraba como «cochera» y como «nave industrial»; un dormitorio, como «bodega».
- Se deja a propósito: en `/es/resina-epoxica-para-pisos` los cuatro acabados salen en la calculadora y otra vez en su explicación, y en la portada dos pisos aparecen en servicios y en el carrusel de productos.

## Lo que Google no resuelve solo

- Reseñas en la ficha de Google: hoy tiene una, de una estrella. Es lo que más pesa en el mapa local. Link para pedirlas: https://g.page/r/CZJm2rdXwJmxEBM/review (enviado a don Mauricio el 2026-12-30).
- Categorías de la ficha de Google: la principal sigue siendo «Contratista de materiales para pisos»; el 2026-12-30 se agregó «Fabricante de muebles» como secundaria, aprobada por Bryam. No cambiar la principal: los pisos traen la mayoría de las visitas.
- Más fotos y datos de trabajos reales (medidas, cantón, plazo): pisos industriales de Coyol y zona franca, y mesas ya entregadas. Pedidas a don Mauricio el 2026-12-30.
- Ventas: don Mauricio contestó el 2026-12-30 que de las 96 solicitudes recuerda dos visitas pagadas que no contrataron y una venta probable (la Mesa Playa). Llegan contactos, no cierres: el freno que él ve es que la gente cree que la resina es barata. Va a hacer dos trabajos de muestra (banca de la piscina y frente de la casa) y mandar el proceso completo.
- Un precio «desde» para mesas. Sin cifra, las búsquedas de precio se pierden contra quien sí la publica.
- Instagram, Pinterest y Marketplace para muebles: la búsqueda de mesas de resina en Google es pequeña.
