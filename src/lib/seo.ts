// Structured data (JSON-LD, https://schema.org) for each page.
import { GITHUB_ORG, ORG_EMAIL } from '../config';
import { ui } from '../i18n/ui';
import { BASE, PAGES, SOCIAL, langIndex, release, url, type Lang, type PageSlug } from './site';

const ORG_ID = `${BASE}#organization`;
const SITE_ID = `${BASE}#website`;

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const text = (html: string) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

/** Questions and answers of a FAQ page, read from its HTML (<details class="qa">). */
export function faqFromHtml(html: string): { q: string; a: string }[] {
  return [...html.matchAll(/<details class="qa"><summary>([\s\S]*?)<\/summary><div class="a">([\s\S]*?)<\/div><\/details>/g)].map(
    (m) => ({ q: text(m[1]), a: text(m[2]) }),
  );
}

export function structuredData(opts: {
  lang: Lang;
  slug: PageSlug;
  path: string;
  pair: [string, string] | null;
  title: string;
  description: string;
  body: string;
  guide?: { name: string; updated: Date };
}) {
  const { lang, slug, path, title, description, body, guide } = opts;
  const t = ui[lang];
  const i = langIndex(lang);
  const pageUrl = url(path);
  const homeUrl = url(PAGES.home[i]);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Overdesk',
      url: BASE,
      logo: { '@type': 'ImageObject', url: `${BASE}img/apple-touch-icon.png`, width: 180, height: 180 },
      email: ORG_EMAIL,
      sameAs: [...SOCIAL, GITHUB_ORG],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: BASE,
      name: 'Overdesk',
      inLanguage: ['en', 'fr'],
      publisher: { '@id': ORG_ID },
    },
  ];
  if (slug === 'notfound') return { '@context': 'https://schema.org', '@graph': graph };

  const inner = slug !== 'home';
  const page: Record<string, unknown> = {
    '@type': slug === 'faq' ? 'FAQPage' : guide ? 'Article' : 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: lang,
    isPartOf: { '@id': SITE_ID },
    publisher: { '@id': ORG_ID },
  };
  if (inner) page.breadcrumb = { '@id': `${pageUrl}#breadcrumb` };
  if (guide) {
    Object.assign(page, {
      headline: guide.name,
      dateModified: guide.updated.toISOString().slice(0, 10),
      author: { '@id': ORG_ID },
      image: `${BASE}img/${t.ogImage}`,
      mainEntityOfPage: pageUrl,
    });
  }
  if (slug === 'faq') {
    page.mainEntity = faqFromHtml(body).map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    }));
  }
  graph.push(page);

  if (inner) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.crumbs.home, item: homeUrl },
        { '@type': 'ListItem', position: 2, name: guide ? guide.name : t.crumbs[slug as keyof typeof t.crumbs], item: pageUrl },
      ],
    });
  }

  if (slug === 'home' || slug === 'download') {
    const app: Record<string, unknown> = {
      '@type': 'SoftwareApplication',
      '@id': `${BASE}#software`,
      name: 'Overdesk',
      description: t.footTag,
      url: homeUrl,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'LaTeX editor',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en', 'fr'],
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      screenshot: `${BASE}img/shots/editor-light.webp`,
      publisher: { '@id': ORG_ID },
    };
    if (release) {
      app.softwareVersion = release.version;
      app.downloadUrl = url(PAGES.download[i]);
      app.releaseNotes = url(PAGES.changelog[i]);
    }
    graph.push(app);
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** JSON for a <script type="application/ld+json">, safe to inline. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
