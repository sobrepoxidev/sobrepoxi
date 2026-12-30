// Carga idempotente de piezas reales del taller (scripts/catalog/piezas-taller.json).
// Por defecto DRY-RUN: valida el JSON y los archivos y no escribe nada.
// Con --apply sube fotos y videos a products/taller/<slug>/<media_version>/, crea o actualiza el
// producto por `name` y crea su inventory en 0.
//
// Uso:
//   node scripts/catalog/load-piezas-taller.mjs <carpeta-de-medios> [--apply]
//   La carpeta contiene <slug>/<archivo> por producto.
//
// Vars (de .env.local, nunca se imprimen): NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const APPLY = process.argv.includes('--apply');
const MEDIA_ROOT = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
const CONTENT_TYPES = { webp: 'image/webp', mp4: 'video/mp4' };

if (!MEDIA_ROOT) throw new Error('falta la carpeta de medios');
const { products } = JSON.parse(readFileSync(join(HERE, 'piezas-taller.json'), 'utf8'));

for (const p of products) {
  for (const field of ['name', 'name_es', 'name_en', 'description_es', 'description_en', 'category_id', 'sku', 'tags', 'media']) {
    if (!p[field]) throw new Error(`${p.sku}: falta ${field}`);
  }
  for (const m of p.media) {
    const path = join(MEDIA_ROOT, p.name, m.file);
    if (!existsSync(path)) throw new Error(`falta ${path}`);
    console.log(`${p.sku} ${m.file} ${Math.round(statSync(path).size / 1024)} KB`);
  }
}
if (!APPLY) {
  console.log('dry-run OK: sin escrituras');
  process.exit(0);
}

const env = Object.fromEntries(
  readFileSync(join(HERE, '..', '..', '.env.local'), 'utf8')
    .split(/\r?\n/)
    .filter((line) => /^[A-Z_0-9]+=/.test(line))
    .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]),
);
const { createClient } = await import('@supabase/supabase-js');
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

const unwrap = ({ data, error }) => {
  if (error) throw error;
  return data;
};
// The catalog tables were seeded with explicit ids, so their sequences lag behind.
const nextId = async (table) =>
  (unwrap(await supabase.from(table).select('id').order('id', { ascending: false }).limit(1))[0]?.id ?? 0) + 1;

for (const p of products) {
  const media = [];
  for (const m of p.media) {
    const ext = m.file.split('.').pop();
    const path = `taller/${p.name}/${p.media_version ?? 'v1'}/${m.file}`;
    unwrap(
      await supabase.storage
        .from('products')
        .upload(path, readFileSync(join(MEDIA_ROOT, p.name, m.file)), { upsert: true, contentType: CONTENT_TYPES[ext] }),
    );
    const { publicUrl } = supabase.storage.from('products').getPublicUrl(path).data;
    media.push({ url: publicUrl, type: ext === 'mp4' ? 'video' : 'image', caption: m.caption });
  }
  const row = {
    name: p.name,
    name_es: p.name_es,
    name_en: p.name_en,
    description: p.description_es,
    description_es: p.description_es,
    description_en: p.description_en,
    category_id: p.category_id,
    sku: p.sku,
    brand: 'SobrePoxi',
    tags: p.tags,
    specifications: p.specifications,
    media,
    colon_price: 0,
    dolar_price: 0,
    discount_percentage: 0,
    is_active: true,
    is_featured: true,
  };
  const existing = unwrap(await supabase.from('products').select('id').eq('name', p.name).maybeSingle());
  const id = existing?.id ?? (await nextId('products'));
  if (existing) unwrap(await supabase.from('products').update(row).eq('id', id));
  else unwrap(await supabase.from('products').insert({ id, ...row }));
  const stock = unwrap(await supabase.from('inventory').select('id').eq('product_id', id).maybeSingle());
  if (!stock) unwrap(await supabase.from('inventory').insert({ id: await nextId('inventory'), product_id: id, quantity: 0 }));
  console.log(`${p.name} -> id ${id} (${existing ? 'actualizado' : 'creado'}), ${media.length} archivos`);
}
