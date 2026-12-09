#!/usr/bin/env node
// Checks the built site in dist/ without a server:
//  - head metadata of every page: title, description, canonical, hreflang (reciprocal),
//    Open Graph and X card tags, share images (absolute https, present in dist/, 1200x630);
//  - structured data: valid JSON, and the fields Google documents as required for
//    FAQPage, SoftwareApplication, BreadcrumbList and Organization;
//  - internal links and #anchors (clean addresses, never .html), and that each page links
//    to every other page of its language.
//
//   npm run build && npm run check
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/config.ts';
import { PAGES, clean } from '../src/lib/pages.ts';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const BASE = SITE.replace(/\/?$/, '/');
const errors = [];
const notes = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].slice(1).map((m) => [m[1], decode(m[2] ?? '')]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((m) => attrs(m[0]));
const text = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DIST).filter((f) => f.endsWith('.html')).map((f) => relative(DIST, f)).sort();
const pages = Object.fromEntries(files.map((f) => [f, readFileSync(join(DIST, f), 'utf8')]));

// File in dist/ for an absolute URL of this site. Pages have clean addresses:
// /features is features.html, /fr/ is fr/index.html (as GitHub Pages serves them).
function distPath(url) {
  if (!url.startsWith(BASE)) return null;
  const p = decodeURIComponent(url.slice(BASE.length).split('#')[0].split('?')[0]);
  if (p === '' || p.endsWith('/')) return p + 'index.html';
  if (/\.[a-z0-9]+$/i.test(p)) return p;
  return p + '.html';
}
function pngSize(path) {
  const b = readFileSync(path);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

/* ---- Head metadata ---- */
const rows = [];
for (const [file, html] of Object.entries(pages)) {
  const head = html.slice(0, html.indexOf('</head>'));
  const meta = {};
  for (const m of tags(head, 'meta')) {
    const key = m.property || m.name;
    if (key) (meta[key] ??= []).push(m.content);
  }
  const one = (key) => {
    const v = meta[key];
    if (!v || !v[0]) fail(file, `missing ${key}`);
    else if (v.length > 1 && key !== 'theme-color') fail(file, `${v.length} × ${key}`);
    return v?.[0] ?? '';
  };
  const title = decode((head.match(/<title>([^<]*)<\/title>/) || [])[1] || '').trim();
  const description = one('description');
  const notFound = file === '404.html';
  if (!title) fail(file, 'missing <title>');
  if (title.length > 60) fail(file, `title is ${title.length} characters (max 60)`);
  if (description.length < 140 || description.length > 160) fail(file, `description is ${description.length} characters (140-160)`);

  const links = tags(head, 'link');
  const canonical = links.filter((l) => l.rel === 'canonical');
  if (canonical.length !== 1) fail(file, `${canonical.length} canonical links`);
  const canon = canonical[0]?.href ?? '';
  if (!canon.startsWith(BASE)) fail(file, `canonical not on ${BASE}: ${canon}`);
  else if (distPath(canon) !== file) fail(file, `canonical ${canon} is not this page`);

  if (notFound) {
    if (one('robots') !== 'noindex') fail(file, '404 page is not noindex');
  } else if (file.includes('guides/') && !links.some((l) => l.rel === 'alternate' && l.hreflang)) {
    notes.push(`${file}: no translation, so no hreflang`);
  } else {
    const alt = Object.fromEntries(links.filter((l) => l.rel === 'alternate' && l.hreflang).map((l) => [l.hreflang, l.href]));
    for (const lang of ['en', 'fr', 'x-default']) if (!alt[lang]) fail(file, `missing hreflang ${lang}`);
    if (alt['x-default'] !== alt.en) fail(file, 'x-default is not the English page');
    if (!Object.values(alt).includes(canon)) fail(file, 'hreflang set does not include the page itself');
    for (const [lang, href] of Object.entries(alt)) {
      const other = pages[distPath(href)];
      if (!other) { fail(file, `hreflang ${lang} points to a missing page: ${href}`); continue; }
      const back = tags(other.slice(0, other.indexOf('</head>')), 'link').filter((l) => l.rel === 'alternate' && l.hreflang).map((l) => l.href);
      if (!back.includes(canon)) fail(file, `hreflang ${lang} (${href}) does not point back`);
    }
  }

  if (one('og:title') !== title) fail(file, 'og:title differs from <title>');
  if (one('og:description') !== description) fail(file, 'og:description differs from the description');
  if (one('og:url') !== canon) fail(file, 'og:url differs from the canonical');
  one('og:type'); one('og:site_name'); one('og:locale'); one('og:locale:alternate'); one('og:image:alt');
  const image = one('og:image');
  if (!/^https:\/\//.test(image)) fail(file, `og:image is not absolute https: ${image}`);
  const imagePath = distPath(image);
  if (!imagePath || !existsSync(join(DIST, imagePath))) fail(file, `og:image not in dist/: ${image}`);
  else {
    const [w, h] = pngSize(join(DIST, imagePath));
    if (String(w) !== one('og:image:width') || String(h) !== one('og:image:height')) fail(file, `og:image is ${w}x${h}, tags say otherwise`);
    if (w !== 1200 || h !== 630) fail(file, `og:image is ${w}x${h}, not 1200x630`);
  }
  if (one('twitter:card') !== 'summary_large_image') fail(file, 'twitter:card is not summary_large_image');
  one('twitter:site');
  if (one('twitter:title') !== title) fail(file, 'twitter:title differs from <title>');
  if (one('twitter:description') !== description) fail(file, 'twitter:description differs');
  if (one('twitter:image') !== image) fail(file, 'twitter:image differs from og:image');
  if (one('twitter:image:alt') !== meta['og:image:alt']?.[0]) fail(file, 'twitter:image:alt differs from og:image:alt');

  /* ---- Structured data ---- */
  const types = [];
  const scripts = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (scripts.length !== 1) fail(file, `${scripts.length} JSON-LD blocks`);
  for (const s of scripts) {
    let data;
    try { data = JSON.parse(s[1]); } catch (e) { fail(file, `JSON-LD does not parse: ${e.message}`); continue; }
    if (data['@context'] !== 'https://schema.org') fail(file, 'JSON-LD @context is not https://schema.org');
    for (const node of data['@graph'] ?? [data]) {
      types.push(node['@type']);
      const need = (cond, msg) => { if (!cond) fail(file, `${node['@type']}: ${msg}`); };
      switch (node['@type']) {
        case 'Organization':
          need(node.name && node.url?.startsWith('https://'), 'name and https url');
          need(node.logo?.url && existsSync(join(DIST, distPath(node.logo.url) ?? '-')), 'logo present in dist/');
          break;
        case 'FAQPage': {
          const qa = node.mainEntity ?? [];
          const shown = (html.match(/<details class="qa">/g) || []).length;
          need(qa.length > 0 && qa.length === shown, `${qa.length} questions in JSON-LD, ${shown} on the page`);
          for (const q of qa) need(q['@type'] === 'Question' && q.name && q.acceptedAnswer?.['@type'] === 'Answer' && q.acceptedAnswer.text, `incomplete question "${q.name}"`);
          break;
        }
        case 'SoftwareApplication':
          need(node.name, 'name');
          need(node.offers?.price !== undefined && node.offers.priceCurrency, 'offers.price and offers.priceCurrency');
          need(node.applicationCategory && node.operatingSystem, 'applicationCategory and operatingSystem (recommended)');
          if (!node.aggregateRating && !node.review) notes.push(`${file}: SoftwareApplication has no aggregateRating or review, which Google requires for the software rich result`);
          break;
        case 'BreadcrumbList':
          need(node.itemListElement?.length >= 2, 'at least two items');
          node.itemListElement?.forEach((it, n) => need(it['@type'] === 'ListItem' && it.position === n + 1 && it.name && it.item, `item ${n + 1}`));
          break;
      }
    }
  }
  rows.push([file, title.length, description.length, image.replace(BASE, '/'), types.join(', ')]);
}

/* ---- Links ---- */
let checked = 0;
for (const [file, html] of Object.entries(pages)) {
  const base = (html.match(/<base href="([^"]*)"/) || [])[1];
  // Relative links resolve from the address the page is served at (/faq, /fr/).
  const from = new URL(base ?? clean(file), BASE);
  const refs = [...html.matchAll(/\s(?:href|src|srcset)="([^"]*)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  const targets = new Set();
  for (const ref of refs) {
    if (!ref) continue;
    const u = new URL(ref, from);
    if (u.origin !== new URL(BASE).origin) continue;
    checked++;
    // Links to pages use the clean address, never ".html" (the 404 page is the exception).
    if (/\.html$/.test(u.pathname) && !u.pathname.endsWith('/404.html')) fail(file, `link ends in .html: ${ref}`);
    const path = distPath(u.href.split('#')[0]);
    if (!existsSync(join(DIST, path))) { fail(file, `broken link ${ref}`); continue; }
    targets.add(path);
    if (u.hash && path.endsWith('.html') && !pages[path].includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) fail(file, `missing anchor ${ref}`);
  }
  // Every page links to all the other pages of its language (header and footer).
  if (file !== '404.html') {
    const lang = file.startsWith('fr/') ? 1 : 0;
    for (const [slug, paths] of Object.entries(PAGES)) {
      if (slug !== 'notfound' && paths[lang] !== file && !targets.has(paths[lang])) fail(file, `no link to ${paths[lang]}`);
    }
  }
}

/* ---- Report ---- */
const pad = (s, n) => String(s).padEnd(n);
console.log(`${pad('page', 26)}${pad('title', 7)}${pad('desc', 6)}${pad('share image', 26)}JSON-LD`);
for (const r of rows) console.log(`${pad(r[0], 26)}${pad(r[1], 7)}${pad(r[2], 6)}${pad(r[3], 26)}${r[4]}`);
console.log(`\n${files.length} pages, ${checked} internal links checked.`);
for (const n of notes) console.log(`note: ${n}`);
if (errors.length) {
  console.log(`\n${errors.length} problem(s):`);
  for (const e of errors) console.log(`  ${e}`);
  process.exit(1);
}
console.log('All checks passed.');
