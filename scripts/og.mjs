#!/usr/bin/env node
// Renders the share image (1200x630) of each inner page, in each language, into
// public/img/og/<slug>-<lang>.png, from the page's own headline. Same layout as the
// brand kit's og-1200x630: logo, headline with one word marked, subtitle, screenshot.
// The pages and their screenshots are listed in src/lib/pages.ts (OG_SHOTS).
// The home page keeps img/og.png and img/og-fr.png.
//
//   npm run build && npm run og && npm run build
//
// Needs Chromium: CHROMIUM=/path/to/chrome, or the Playwright one in ~/.cache/ms-playwright.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { OG_SHOTS, PAGES } from '../src/lib/pages.ts';

const root = new URL('..', import.meta.url);
const file = (p) => fileURLToPath(new URL(p, root));

const SUB = { en: 'Free LaTeX editor for Windows, macOS and Linux', fr: 'Éditeur LaTeX gratuit pour Windows, macOS et Linux' };

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function headline(path) {
  const html = readFileSync(file(`dist/${path}`), 'utf8');
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  return decode(h1.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

// The last word gets the marker, as "typeset" does on the brand image.
function marked(text) {
  const m = text.match(/^(.*\s)?(\S+?)([.!?…]*)$/);
  return `${esc(m[1] || '')}<span class="mark">${esc(m[2])}</span>${esc(m[3])}`;
}

function page(lang, title, shot) {
  const asset = (p) => new URL(`public/${p}`, root).href;
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:Jakarta;src:url(${asset('fonts/plus-jakarta-sans-latin-wght-normal.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:Jakarta;src:url(${asset('fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2')}) format("woff2");font-weight:200 800;unicode-range:U+0100-024F,U+1E00-1EFF}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:#FFFFFF;font-family:Jakarta,sans-serif;color:#16181D;-webkit-font-smoothing:antialiased;position:relative}
.a{position:absolute}
.logo{left:525px;top:48px;height:36px;width:149px}
h1{left:60px;width:1080px;top:116px;text-align:center;font-weight:800;letter-spacing:-.045em;line-height:.94;word-spacing:.07em;text-wrap:balance}
.mark{background-image:linear-gradient(#E4F55B,#E4F55B);background-repeat:no-repeat;background-size:100% .5em;background-position:0 90%;padding:0 .08em;margin:0 -.08em}
.sub{left:0;width:1200px;text-align:center;font-size:22px;font-weight:500;letter-spacing:-.01em;color:#4E545E;white-space:nowrap}
.shot{left:220px;width:760px;border-radius:14px;border:1px solid #D9DEE4;box-shadow:0 1px 2px rgba(22,24,29,.06),0 24px 60px -16px rgba(22,24,29,.18);display:block;background:#fff}
</style></head><body>
<img class="a logo" src="${asset('img/overdesk-logo-ink.svg')}" alt="">
<h1 class="a">${marked(title)}</h1>
<p class="a sub">${esc(SUB[lang])}</p>
<img class="a shot" src="${asset(`img/shots/${shot}`)}" alt="">
<script>
// Largest size up to 80px that keeps the headline on two lines.
const h1 = document.querySelector('h1'), sub = document.querySelector('.sub'), shot = document.querySelector('.shot');
for (let size = 80; size >= 44; size -= 2) {
  h1.style.fontSize = size + 'px';
  if (h1.offsetHeight <= size * 0.94 * 2 + 8) break;
}
const y = 116 + h1.offsetHeight + 34;
sub.style.top = y + 'px';
shot.style.top = (y + 72) + 'px';
</script></body></html>`;
}

function chromiumPath() {
  if (process.env.CHROMIUM) return process.env.CHROMIUM;
  const cache = `${homedir()}/.cache/ms-playwright`;
  const dirs = existsSync(cache) ? readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse() : [];
  for (const d of dirs) {
    const p = `${cache}/${d}/chrome-linux64/chrome`;
    if (existsSync(p)) return p;
  }
  return undefined;
}

const browser = await chromium.launch({ executablePath: chromiumPath() });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
mkdirSync(file('public/img/og'), { recursive: true });
// The page is loaded from a file so that it can use the fonts and images in public/.
mkdirSync(file('node_modules/.og'), { recursive: true });
const tmp = file('node_modules/.og/og.html');
for (const [slug, shot] of Object.entries(OG_SHOTS)) {
  for (const [i, lang] of ['en', 'fr'].entries()) {
    const title = headline(PAGES[slug][i]);
    writeFileSync(tmp, page(lang, title, shot));
    await tab.goto(new URL('node_modules/.og/og.html', root).href, { waitUntil: 'load' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.waitForTimeout(150);
    const out = `public/img/og/${slug}-${lang}.png`;
    await tab.screenshot({ path: file(out) });
    console.log(`${out}  ${title}`);
  }
}
await browser.close();
