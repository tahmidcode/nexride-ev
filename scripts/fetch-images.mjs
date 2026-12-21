// Downloads the high-resolution Pexels source photographs used by the NEXRIDE EV
// storefront into public/img/source/. All photos are free to use under the
// Pexels license (https://www.pexels.com/license/).
//
// Usage: node scripts/fetch-images.mjs [name ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'img', 'source');
fs.mkdirSync(outDir, { recursive: true });

// local name -> Pexels photo id
export const PHOTO_IDS = {
  // Products & hero
  hero: 32433028,
  x1: 18507432,
  x2: 9924837,
  x3: 1413412,
  r1: 32576306,
  z1: 14960027,
  s1: 7420572,
  s2: 32980295,
  s3: 33109345,
  // Lifestyle & editorial
  'life-city': 39112052,
  'life-crew': 39112154,
  'life-turbine': 18772142,
  'life-neon': 9607393,
  'life-rider': 39112163,
  showroom: 5622283,
  'tech-charge': 12737898,
  'detail-cockpit': 36050213,
  'detail-helmet': 4551845,
};

const only = process.argv.slice(2);
for (const [name, id] of Object.entries(PHOTO_IDS)) {
  if (only.length && !only.includes(name)) continue;
  const dest = path.join(outDir, `${name}.jpg`);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
    console.log('skip', name);
    continue;
  }
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2600`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (NEXRIDE build script)' },
  });
  if (!res.ok) {
    console.error('FAILED', name, res.status);
    continue;
  }
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log('ok', name, fs.statSync(dest).size);
}
