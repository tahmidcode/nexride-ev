import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (name) => path.join(root, 'public', 'img', 'source', `${name}.jpg`);
const dest = (name) => path.join(root, 'public', 'img', `${name}.jpg`);

/**
 * Each job extracts a region from a source image (in source pixels) and resizes
 * it to an exact output size. `extract` is optional (defaults to full image).
 * Source photo ids live in scripts/fetch-images.mjs (all Pexels license).
 */
const jobs = [
  // Hero (16:9) — rider + bike framed against the green-lit skyline.
  { out: 'hero', from: 'hero', extract: [0, 1330, 2600, 1463], size: [2400, 1350], quality: 84 },

  // Product cards (4:3, 1200x900)
  { out: 'x1', from: 'x1', extract: [289, 0, 2311, 1733], size: [1200, 900], quality: 82 },
  { out: 'x2', from: 'x2', extract: [170, 0, 2311, 1733], size: [1200, 900], quality: 82 },
  { out: 'x3', from: 'x3', extract: [150, 0, 2311, 1733], size: [1200, 900], quality: 82 },
  { out: 'r1', from: 'r1', extract: [140, 0, 2311, 1733], size: [1200, 900], quality: 82 },
  { out: 'z1', from: 'z1', extract: [0, 1215, 2600, 1950], size: [1200, 900], quality: 82 },
  { out: 's1', from: 's1', extract: [0, 1460, 1659, 1244], size: [1200, 900], quality: 82 },
  { out: 's2', from: 's2', extract: [289, 0, 2311, 1733], size: [1200, 900], quality: 82 },
  { out: 's3', from: 's3', extract: [145, 0, 2311, 1733], size: [1200, 900], quality: 82 },

  // Lifestyle / editorial
  { out: 'life-city', from: 'life-city', extract: [700, 0, 1386, 1733], size: [1000, 1250], quality: 80 },
  { out: 'life-neon', from: 'life-neon', extract: [0, 54, 2600, 1625], size: [1600, 1000], quality: 80 },
  { out: 'life-turbine', from: 'life-turbine', size: [1000, 1250], quality: 80 },
  { out: 'life-rider', from: 'life-rider', extract: [260, 0, 2080, 2600], size: [1000, 1250], quality: 80 },
  { out: 'life-crew', from: 'life-crew', extract: [0, 400, 2600, 3250], size: [1000, 1250], quality: 80 },
  { out: 'life-showroom', from: 'showroom', extract: [0, 54, 2600, 1625], size: [1600, 1000], quality: 80 },
  { out: 'tech-charge', from: 'tech-charge', extract: [145, 0, 2311, 1733], size: [1400, 1050], quality: 82 },
  { out: 'detail-cockpit', from: 'detail-cockpit', size: [1000, 1250], quality: 80 },
  { out: 'detail-helmet', from: 'detail-helmet', extract: [0, 300, 2600, 3250], size: [1000, 1250], quality: 80 },
];

const only = process.argv.slice(2);
for (const job of jobs) {
  if (only.length && !only.includes(job.out)) continue;
  const input = src(job.from);
  if (!fs.existsSync(input)) {
    console.error('missing source', job.from);
    continue;
  }
  let pipeline = sharp(input);
  if (job.extract) {
    const [left, top, width, height] = job.extract;
    pipeline = pipeline.extract({ left, top, width, height });
  }
  await pipeline
    .resize(job.size[0], job.size[1], { fit: 'cover' })
    .jpeg({ quality: job.quality, mozjpeg: true, chromaSubsampling: '4:2:0' })
    .toFile(dest(job.out));
  const meta = await sharp(dest(job.out)).metadata();
  console.log(
    `${job.out}.jpg`.padEnd(20),
    `${meta.width}x${meta.height}`,
    `${(fs.statSync(dest(job.out)).size / 1024).toFixed(0)} KB`
  );
}

// Social share image (1200x630) from the hero crop.
if (!only.length || only.includes('og-image')) {
  await sharp(dest('hero'))
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(dest('og-image'));
  console.log('og-image.jpg'.padEnd(20), '1200x630');
}
