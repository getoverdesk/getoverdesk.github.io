// Site structure, release data and small helpers shared by every page.
import releaseData from '../data/release.json';
import configJs from '../../public/config.js?raw';
import { SITE } from '../config';
import { pageUrl, type Lang } from './pages';

export * from './pages';
export type { Lang, Slug } from './pages';
export type AssetKind = 'exe' | 'msi' | 'dmg' | 'appimage' | 'deb' | 'rpm';

/** Site address with a trailing slash (set in src/config.ts). */
export const BASE = SITE.replace(/\/?$/, '/');

// The public repository and the social accounts are set once, in public/config.js (main.js reads it too).
export const REPO = configJs.match(/repo:\s*'([^']+)'/)![1];
export const RELEASES = `https://github.com/${REPO}/releases`;
export const SOCIAL: string[] = [...(configJs.match(/social:\s*\{([^}]*)\}/)?.[1] ?? '').matchAll(/'(https:\/\/[^']+)'/g)].map((m) => m[1]);

/** Absolute URL of a page, as used in canonical, hreflang and og:url. */
export const url = (path: string) => pageUrl(BASE, path);

/** French punctuation: no-break space inside « », narrow no-break space before ; : ! ? */
export function frenchSpacing(text: string): string {
  return text
    .replace(/ (»)/g, ' $1')
    .replace(/ ([;:!?])/g, ' $1')
    .replaceAll('« ', '« ');
}

/* ---- Release ---- */

export interface Release {
  tag: string;
  version: string;
  date: string;
  assets: Record<AssetKind, { name: string; size: number }>;
}

/** The latest public release (src/data/release.json, filled by `npm run release`), or null before the first one. */
export const release: Release | null = (releaseData as { release: Release | null }).release ?? null;

const MONTHS: Record<Lang, string[]> = {
  en: 'January February March April May June July August September October November December'.split(' '),
  fr: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' '),
};

export function assetUrl(r: Release, kind: AssetKind): string {
  return `${RELEASES}/download/${r.tag}/${r.assets[kind].name}`;
}

export function assetSize(r: Release, kind: AssetKind, lang: Lang): string {
  const mb = r.assets[kind].size / 1_000_000;
  return `${Math.round(mb)} ${lang === 'fr' ? 'Mo' : 'MB'}`;
}

/** "v0.2.4, December 2026" */
export function releaseLine(r: Release, lang: Lang): string {
  const year = Number(r.date.slice(0, 4));
  const month = Number(r.date.slice(5, 7));
  return `v${r.version}, ${MONTHS[lang][month - 1]} ${year}`;
}

/* ---- Changelog ---- */

/** Publication date of each release shown on the changelog pages (the notes themselves live in the pages). Add the new tag here first. */
export const CHANGELOG_DATES: Record<string, string> = {
  'v0.3.12': '2026-12-13',
  'v0.3.11': '2026-12-12',
  'v0.3.8': '2026-12-12',
  'v0.3.7': '2026-12-09',
  'v0.3.5': '2026-12-09',
  'v0.3.4': '2026-12-09',
};

/** Releases opened by default; older ones are folded. Keep in step with OPEN_COUNT in public/main.js. */
export const CHANGELOG_OPEN = 2;

/** "12 December 2026" / "12 décembre 2026" from an ISO date. */
export function longDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[lang][m - 1]} ${y}`;
}
