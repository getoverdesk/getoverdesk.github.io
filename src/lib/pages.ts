// The pages of the site and their addresses in each language. Used by the pages,
// the sitemap and llms.txt. Plain data only: astro.config.mjs imports it too.

export type Lang = 'en' | 'fr';
export type Slug = 'home' | 'features' | 'sync' | 'download' | 'changelog' | 'privacy' | 'faq' | 'guides' | 'notfound';
/** A page of the list above, or a guide (src/content/guides). */
export type PageSlug = Slug | 'guide';

// slug -> [English path, French path]. These are the published URLs: do not rename.
export const PAGES: Record<Slug, [string, string]> = {
  home: ['index.html', 'fr/index.html'],
  features: ['features.html', 'fr/fonctionnalites.html'],
  sync: ['sync.html', 'fr/synchronisation.html'],
  download: ['download.html', 'fr/telechargement.html'],
  changelog: ['changelog.html', 'fr/nouveautes.html'],
  privacy: ['privacy.html', 'fr/confidentialite.html'],
  faq: ['faq.html', 'fr/faq.html'],
  guides: ['guides/index.html', 'fr/guides/index.html'],
  // Served by GitHub Pages for any missing path: links resolve from the root (<base href="/">).
  notfound: ['404.html', 'fr/index.html'],
};

// Pages with their own share image (public/img/og/<slug>-<lang>.png, made by `npm run og`),
// and the screenshot shown on it. The others use img/og.png and img/og-fr.png.
export const OG_SHOTS: Partial<Record<Slug, string>> = {
  features: 'palette-light.webp',
  sync: 'sync-light.webp',
  download: 'editor-light.webp',
  changelog: 'references-light.webp',
  privacy: 'dashboard-light.webp',
  faq: 'problems-light.webp',
};

export const langIndex = (lang: Lang) => (lang === 'en' ? 0 : 1);
export const pathOf = (slug: Slug, lang: Lang) => PAGES[slug][langIndex(lang)];
export const rootOf = (path: string) => '../'.repeat(path.split('/').length - 1);

/**
 * Address of a page file as visitors see it: no ".html", and folders for index pages
 * ("features.html" -> "features", "fr/index.html" -> "fr/", "index.html" -> "").
 * GitHub Pages serves /features from features.html without a redirect.
 */
export const clean = (path: string) => path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');

/** Relative link between two site files, in clean form ("fr/x.html" -> "../y"). */
export function rel(fromPath: string, toPath: string): string {
  const prefix = rootOf(fromPath);
  const target = clean(toPath);
  if (!target) return prefix || './';
  return prefix + target;
}

/** Absolute URL of a page file ("fr/index.html" -> "<site>/fr/", "features.html" -> "<site>/features"). */
export const pageUrl = (site: string, path: string) => site.replace(/\/?$/, '/') + clean(path);
