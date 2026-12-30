# SobrePoxi

Sitio de SobrePoxi (pisos epóxicos y muebles de resina y madera, Costa Rica): <https://sobrepoxi.com>.

Next.js 15 (App Router), React 19, TypeScript estricto, Tailwind 4, next-intl (`/es` y `/en`) y Supabase. Arquitectura por features; ver [`CLAUDE.md`](./CLAUDE.md).

## Comandos

```bash
pnpm dev         # desarrollo en http://localhost:3000
pnpm typecheck
pnpm lint
pnpm build
```

`pnpm typecheck` y `pnpm build` no se corren a la vez: ambos usan `.next/types`.

## Producción

Servidor propio (`ssh server`), PM2 `sobrepoxi` detrás de nginx. **No está en Vercel** desde el 2026-10-19.

```bash
bash scripts/deploy/vps.sh   # publica el commit actual (HEAD)
```

Cada publicación queda en `/opt/sobrepoxi/releases/<commit>`; volver atrás es apuntar `/opt/sobrepoxi/current` a la anterior y recargar PM2.

## Catálogo

Los productos viven en Supabase (tabla `products`). Se cargan con scripts que por defecto solo ensayan; con `--apply` escriben:

- `scripts/catalog/load-a-pedido.mjs`: modelos para encargar.
- `scripts/catalog/load-piezas-taller.mjs <carpeta-de-medios>`: piezas reales del taller.

## Medición

- Visitas y clics a WhatsApp: Umami en `stats.bryamlopez.com` (`ssh ticacode1`).
- Búsqueda: Google Search Console, propiedad `sobrepoxi.com`.

## Documentación

- [`docs/SEO-2026-12-30-PISOS-Y-MUEBLES.md`](./docs/SEO-2026-12-30-PISOS-Y-MUEBLES.md): estrategia vigente y qué página responde cada búsqueda.
- [`docs/SEO-2026-10-26-PLAN-ESTRATEGICO.md`](./docs/SEO-2026-10-26-PLAN-ESTRATEGICO.md): plan anterior; siguen vigentes las reglas de precio de pisos.
