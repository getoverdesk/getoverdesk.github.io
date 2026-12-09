#!/usr/bin/env node
// Makes smaller copies of the screenshots for phones and small windows:
// public/img/shots/<name>.webp -> public/img/shots/w/<name>-400.webp, -800, -1400
// (only the widths smaller than the original), and lists them in src/data/images.json.
// The pages then offer them with srcset/sizes (src/lib/images.ts); the originals stay.
//
//   npm run images     (after adding or replacing a screenshot)
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTHS = [400, 800, 1400];
const dir = fileURLToPath(new URL('../public/img/shots/', import.meta.url));
const out = fileURLToPath(new URL('../public/img/shots/w/', import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// Only the screenshots the pages show (the share images use the others at full size).
const pagesDir = new URL('../src/pages/', import.meta.url);
const used = new Set(
  readdirSync(pagesDir, { recursive: true })
    .filter((f) => String(f).endsWith('.astro'))
    .flatMap((f) => [...readFileSync(new URL(String(f), pagesDir), 'utf8').matchAll(/img\/shots\/([\w-]+)\.webp/g)].map((m) => m[1])),
);

const manifest = {};
for (const file of readdirSync(dir).filter((f) => f.endsWith('.webp')).sort()) {
  const name = file.replace(/\.webp$/, '');
  if (!used.has(name)) continue;
  const { width, height } = await sharp(dir + file).metadata();
  const widths = WIDTHS.filter((w) => w < width);
  for (const w of widths) {
    await sharp(dir + file).resize({ width: w }).webp({ quality: 82, effort: 6 }).toFile(`${out}${name}-${w}.webp`);
  }
  manifest[name] = { width, height, widths };
  console.log(`${file} ${width}x${height} -> ${widths.join(', ') || 'no smaller copy'}`);
}
writeFileSync(new URL('../src/data/images.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n');
