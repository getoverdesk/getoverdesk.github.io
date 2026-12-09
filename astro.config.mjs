// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';
import { PAGES, pageUrl } from './src/lib/pages.ts';
import llms from './integrations/llms.mjs';

// Sitemap entries: each page at its clean address (/features, /fr/), with its
// other-language version and x-default (English). Keys drop any ".html" or trailing
// slash, so they match however @astrojs/sitemap reports a page.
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
  // Files: features.html, fr/index.html, 404.html. Links use clean addresses (/features,
  // /fr/): GitHub Pages serves /features from features.html with no redirect.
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
        if (!entry) return { ...item, url: item.url.replace(/(\.html|\/)$/, '') };
        return { ...item, ...entry };
      },
    }),
    llms(),
  ],
});
