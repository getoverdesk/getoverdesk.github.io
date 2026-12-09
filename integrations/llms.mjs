// Writes /llms.txt and /llms-full.txt (https://llmstxt.org) after the build.
// The page list and the full text are read from the built pages, so they always
// match the site. Only the summary below is written by hand: keep it factual.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import TurndownService from 'turndown';

const SUMMARY =
  'Overdesk is a free LaTeX editor for Windows, macOS and Linux that runs on your own computer. ' +
  'It ships with its own TeX engine (Tectonic) and with biber for bibliographies, so no TeX distribution is needed; ' +
  'after the first compile has downloaded the LaTeX packages a document needs, it works offline. ' +
  'Projects are ordinary folders on disk. Sync and collaboration are optional and go through the user’s own GitHub account ' +
  '(one private repository per project); Overdesk has no account system, no server of its own, and no telemetry.';

const FACTS = [
  '- Price: free. No account needed.',
  '- Platforms: Windows (64-bit installer and .msi), macOS (one universal app for Intel and Apple silicon), Linux (AppImage, .deb, .rpm).',
  '- Interface languages: English and French. Spell checking in English and French, offline.',
  '- TeX engine: Tectonic, built in, with biber. The PDF recompiles when you pause typing; SyncTeX works both ways.',
  '- Sync and co-authors: optional, through the user’s own GitHub account. Without it, nothing leaves the computer.',
  '- Privacy: no telemetry and no analytics. The app goes online only to fetch LaTeX packages, look up a DOI or arXiv ID you add, check for updates, and sync with GitHub once you connect it.',
];

// English pages first, then French, with the description of each page.
const SECTIONS = [
  ['Pages', ['index.html', 'features.html', 'sync.html', 'download.html', 'changelog.html', 'privacy.html', 'faq.html']],
  ['Pages in French', ['fr/index.html', 'fr/fonctionnalites.html', 'fr/synchronisation.html', 'fr/telechargement.html', 'fr/nouveautes.html', 'fr/confidentialite.html', 'fr/faq.html']],
];
const FULL = ['features.html', 'faq.html', 'privacy.html', 'download.html'];

// Clean address of a page file ("fr/index.html" -> "fr/", "faq.html" -> "faq").
const clean = (path) => path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const meta = (html, name) => decode((html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`)) || [])[1] || '');
const title = (html) => decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');

function markdown(html, pageUrl) {
  const main = html.match(/<main id="main">([\s\S]*?)<\/main>/)[1];
  const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '*' });
  // Pictures, icons and the interactive demo carry no facts.
  td.remove(['script', 'style', 'svg', 'img', 'picture', 'textarea', 'button', 'label']);
  td.addRule('drop', {
    filter: (node) => node.getAttribute('aria-hidden') === 'true' || node.hasAttribute('data-pg') || /\b(toc|sr|here)\b/.test(node.getAttribute('class') || ''),
    replacement: () => '',
  });
  // Installer rows on the download page: one list line each.
  td.addRule('os-file', {
    filter: (node) => /\bos-file\b/.test(node.getAttribute('class') || ''),
    replacement: (_content, node) => {
      const name = node.querySelector('strong').textContent.trim();
      const ext = node.querySelector('.ext').textContent.trim();
      const info = node.querySelector('strong + span');
      const size = info.querySelector('.size');
      const detail = [...info.childNodes].filter((n) => n !== size).map((n) => n.textContent).join('').trim();
      const link = node.nodeName === 'A' ? ` ([download](${node.getAttribute('href')}))` : '';
      return `\n- **${name}** (\`${ext}\`): ${detail}${size ? `, ${size.textContent.trim()}` : ''}${link}\n`;
    },
  });
  // Tags (template names and the like) read as a comma-separated list.
  td.addRule('tags', {
    filter: (node) => node.nodeName === 'SPAN' && /\btag\b/.test(node.getAttribute('class') || ''),
    replacement: (content, node) => content + (node.nextElementSibling && /\btag\b/.test(node.nextElementSibling.getAttribute('class') || '') ? ', ' : ''),
  });
  // Privacy page: who receives each request.
  td.addRule('recipient', {
    filter: (node) => node.nodeName === 'P' && /\bto\b/.test(node.getAttribute('class') || ''),
    replacement: (content) => `\n\nSent to: ${content.trim()}\n\n`,
  });
  td.addRule('summary', { filter: 'summary', replacement: (content) => `\n\n### ${content.trim()}\n\n` });
  td.addRule('links', {
    filter: (node) => node.nodeName === 'A' && !!node.getAttribute('href'),
    replacement: (content, node) => {
      const text = content.trim();
      const href = node.getAttribute('href');
      if (!text || href.startsWith('#')) return text;
      return `[${text}](${new URL(href, pageUrl).href})`;
    },
  });
  return td
    .turndown(main)
    .replace(/[ \t]+$/gm, '')
    .replace(/^(\s*)-\s{2,}/gm, '$1- ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export default function llms() {
  let site = '';
  return {
    name: 'overdesk-llms',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = String(config.site).replace(/\/?$/, '/');
      },
      'astro:build:done': ({ dir }) => {
        const read = (path) => readFileSync(new URL(path, dir), 'utf8');
        const { release } = JSON.parse(readFileSync(new URL('../src/data/release.json', import.meta.url), 'utf8'));
        const repo = readFileSync(new URL('../public/config.js', import.meta.url), 'utf8').match(/repo:\s*'([^']+)'/)[1];
        const status = release
          ? `- Latest release: v${release.version} (${release.date.slice(0, 10)}), https://github.com/${repo}/releases`
          : `- Status: in private testing. The first public release is not out yet; it will appear on https://github.com/${repo}/releases`;
        const head = [`> ${SUMMARY}`, '', ...FACTS, status, ''];

        const index = ['# Overdesk', '', ...head];
        // Guides (src/content/guides), when there are some.
        const guides = (folder) =>
          existsSync(new URL(folder, dir)) ? readdirSync(new URL(folder, dir)).filter((f) => f.endsWith('.html')).sort().map((f) => folder + f) : [];
        const sections = [...SECTIONS, ['Guides', guides('guides/')], ['Guides in French', guides('fr/guides/')]].filter(([, p]) => p.length);
        for (const [section, paths] of sections) {
          index.push(`## ${section}`, '');
          for (const path of paths) {
            const html = read(path);
            index.push(`- [${title(html)}](${site}${clean(path)}): ${meta(html, 'description')}`);
          }
          index.push('');
        }
        index.push('## Optional', '', `- [Full text](${site}llms-full.txt): the features, FAQ, privacy and download pages in Markdown, in English.`, '');
        writeFileSync(new URL('llms.txt', dir), index.join('\n'));

        const full = ['# Overdesk: full text', '', ...head];
        for (const path of FULL) {
          full.push('---', '', `Source: ${site}${clean(path)}`, '', markdown(read(path), site + clean(path)), '');
        }
        writeFileSync(new URL('llms-full.txt', dir), full.join('\n'));
      },
    },
  };
}
