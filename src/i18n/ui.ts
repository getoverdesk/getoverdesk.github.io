// Text shared by every page: header, footer, download buttons and release states.
// Page text lives in the page files themselves (src/pages for English, src/pages/fr for French).
import type { Lang, Slug } from '../lib/site';

export interface UI {
  skip: string;
  navLabel: string;
  nav: [Slug, string][];
  download: string;
  menu: string;
  otherLang: string;
  otherLangShort: string;
  otherLangLabel: string;
  homeLabel: string;
  footTag: string;
  footCols: [string, [Slug, string][]][];
  contact: string;
  source: string;
  locale: string;
  ogImage: string;
  ogImageAlt: string;
  /** Label of the main download button (main.js swaps it for "Download for Linux" and so on). */
  downloadButton: string;
  /** Shown instead of the download button while there is no public release. */
  watchButton: string;
  /** Page names in search results breadcrumbs (structured data, not shown on the page). */
  crumbs: Record<Exclude<Slug, 'notfound'>, string>;
}

export const ui: Record<Lang, UI> = {
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    nav: [['features', 'Features'], ['sync', 'Sync'], ['changelog', 'Changelog'], ['privacy', 'Privacy'], ['faq', 'FAQ']],
    download: 'Download',
    menu: 'Menu',
    otherLang: 'Français',
    otherLangShort: 'FR',
    otherLangLabel: 'Lire en français',
    homeLabel: 'Overdesk home',
    footTag: 'A LaTeX editor that runs on your own computer. Free for Windows, macOS and Linux.',
    footCols: [
      ['Product', [['features', 'Features'], ['sync', 'Sync and collaboration'], ['download', 'Download'], ['changelog', 'Changelog']]],
      ['Help', [['faq', 'FAQ'], ['guides', 'Guides'], ['privacy', 'Privacy']]],
    ],
    contact: 'Contact',
    source: 'Releases on GitHub',
    locale: 'en_US',
    ogImage: 'og.png',
    ogImageAlt: 'Overdesk. Write the math, see it typeset.',
    downloadButton: 'Download Overdesk',
    watchButton: 'Watch on GitHub',
    crumbs: { home: 'Home', features: 'Features', sync: 'Sync and collaboration', download: 'Download', changelog: 'Changelog', privacy: 'Privacy', faq: 'FAQ', guides: 'Guides' },
  },
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Principal',
    nav: [['features', 'Fonctionnalités'], ['sync', 'Synchro'], ['changelog', 'Nouveautés'], ['privacy', 'Confidentialité'], ['faq', 'FAQ']],
    download: 'Télécharger',
    menu: 'Menu',
    otherLang: 'English',
    otherLangShort: 'EN',
    otherLangLabel: 'Read in English',
    homeLabel: 'Accueil d’Overdesk',
    footTag: 'Un éditeur LaTeX qui tourne sur votre ordinateur. Gratuit pour Windows, macOS et Linux.',
    footCols: [
      ['Produit', [['features', 'Fonctionnalités'], ['sync', 'Synchro et travail à plusieurs'], ['download', 'Télécharger'], ['changelog', 'Nouveautés']]],
      ['Aide', [['faq', 'FAQ'], ['guides', 'Guides'], ['privacy', 'Confidentialité']]],
    ],
    contact: 'Contact',
    source: 'Versions sur GitHub',
    locale: 'fr_FR',
    ogImage: 'og-fr.png',
    ogImageAlt: 'Overdesk : écrivez la formule, voyez-la composée.',
    downloadButton: 'Télécharger Overdesk',
    watchButton: 'Suivre sur GitHub',
    crumbs: { home: 'Accueil', features: 'Fonctionnalités', sync: 'Synchro et travail à plusieurs', download: 'Télécharger', changelog: 'Nouveautés', privacy: 'Confidentialité', faq: 'FAQ', guides: 'Guides' },
  },
};

// Contact addresses shown in the footer. main.js also takes them from public/config.js.
export const EMAILS = {
  contact: 'contact@getoverdesk.com',
  support: 'support@getoverdesk.com',
};
