// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';
import { PAGES, pageUrl } from './src/lib/pages.ts';
import llms from './integrations/llms.mjs';

// Sitemap entries: each page at its .html address, with its other-language version
// and x-default (English). Keys are addresses without ".html" or trailing slash, the
// form @astrojs/sitemap reports them in.
const key = (u) => u.replace(/(index)?\.html$/, '').replace(/\/$/, '');
const entries = new Map();
for (const [slug, [en, fr]] of Object.entries(PAGES)) {
  if (slug === 'notfound') continue;
  const links = [
    { lang: 'en', url: pageUrl(SITE, en) },
    { lang: 'fr', url: pageUrl(SITE, fr) },
    { lang: 'x-default', url: pageUrl(SITE, en) },
  ];
  for (const path of [en, fr]) entries.set(key(pageUrl(SITE, path)), { url: pageUrl(SITE, path), links });
}

export default defineConfig({
  site: SITE,
  // Pages keep their .html addresses: /features.html, /fr/fonctionnalites.html, /404.html.
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  // Keep the HTML as written: line breaks between inline elements matter for spacing.
  compressHTML: false,
  devToolbar: { enabled: false },
  // Use this folder's tsconfig even when the folder sits inside another project.
  vite: { tsconfig: './tsconfig.json' },
  integrations: [
    sitemap({
      filter: (page) => !/\/404(\.html)?$/.test(page),
      serialize: (item) => {
        // Guides (src/content/guides) are listed as they are; their hreflang is in the page.
        const entry = entries.get(key(item.url));
        if (!entry) return /\/guides\//.test(item.url) ? { ...item, url: `${item.url.replace(/\/$/, '')}.html` } : item;
        return { ...item, ...entry };
      },
    }),
    llms(),
  ],
});
