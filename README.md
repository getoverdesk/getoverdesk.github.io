# Overdesk website

The site at https://getoverdesk.com (served by GitHub Pages from the repository `getoverdesk/getoverdesk.github.io`), built with [Astro](https://astro.build) as plain static HTML. English pages sit at the root, French pages under `fr/`.

## Edit the text

- **Page text**: each page is one file in `src/pages/` (English) or `src/pages/fr/` (French). The page's title and description for search engines are at the top, in `<Page title="…" description="…">`. The rest is ordinary HTML: change the words between the tags.
- **Header, footer and button labels**: `src/i18n/ui.ts`, one block per language.
- **French punctuation**: type ordinary spaces (`Pourquoi ?`, `« texte »`, `Note :`). The build adds the right non-breaking spaces.
- **Social accounts, e-mail addresses, repository**: `public/config.js`.
- **Site address, search engine verification, X account**: `src/config.ts`.
- `{"{equation}"}` in a page means the literal text `{equation}`: curly braces have a meaning in Astro files, so literal ones are written this way.
- Keep the file names: they are the page addresses (`features.astro` → `/features`, `fr/fonctionnalites.astro` → `/fr/fonctionnalites`). Link to other pages by that address, without `.html`: `href="download"`, or `href="features#palette"` for a section.

Each page's title should stay under 60 characters and its description between 140 and 160: they are what search results show.

**Screenshots**: put them in `public/img/shots/` and write a plain `<img src="img/shots/name.webp" width="…" height="…" alt="…">`. Then run `npm run images`: it makes 400, 800 and 1400 px copies in `public/img/shots/w/`, and the build offers them to smaller screens (srcset and sizes, in `src/lib/images.ts`).

**Address**: the site address is `SITE` in `src/config.ts`; canonicals, language links, share tags, the sitemap, robots.txt, llms.txt and structured data all follow it. `public/CNAME` holds the custom domain for GitHub Pages; change both together.

Shared parts live in `src/components/` (header, footer, language switch, download button, installer rows, KaTeX formula) and `src/layouts/Page.astro` (the `<head>` and page frame). Styles, scripts, fonts and images are in `public/` and are copied as they are.

## Guides

Long-form pages (how-tos, comparisons) are Markdown files in `src/content/guides/en/` and `src/content/guides/fr/`. Copy `_template.md` in the same folder, give it a new file name (it becomes the address: `en/offline-latex-editor.md` → `/guides/offline-latex-editor`, `fr/editeur-latex-hors-ligne.md` → `/fr/guides/editeur-latex-hors-ligne`), fill in the fields at the top, and set `draft: false`. Set `translation` to the file name of the same guide in the other language to pair them (language switch and hreflang). The build refuses a title over 60 characters or a description outside 140–160.

## Release data

The download buttons, installer links and sizes come from `src/data/release.json`.

```sh
npm run release            # read the latest release of getoverdesk/overdesk (needs the GitHub CLI, gh)
npm run release -- v0.3.1  # or a given tag
```

- With no public release yet, the file is `{"release": null}`: the site says the first public release is on its way and links to the releases page on GitHub, with no download links.
- When a release exists, the buttons point to its installers.
- If GitHub cannot be reached, or the release lacks an installer, the script leaves the file as it is and exits with an error.

## Run locally

Requires Node 24 (Astro needs 22.23 or later).

```sh
npm install
npm run dev        # http://localhost:4321/ with live reload
npm run build      # writes the site to dist/
npm run preview    # serves dist/
```

## Deploy

Every push to `main` deploys the site with GitHub Actions (`.github/workflows/deploy.yml`). In the repository settings, under Pages, set the source to **GitHub Actions** once.

The workflow also runs:

- every day at 06:00 UTC, and on demand (Actions › Deploy to GitHub Pages › Run workflow);
- when the app's release pipeline sends a `release-published` event:
  `gh api repos/getoverdesk/getoverdesk.github.io/dispatches -f event_type=release-published`.

Before building, it runs `npm run release`, so the download buttons follow the latest public release without a commit. If that step fails (network, GitHub down), the build goes on with the committed `src/data/release.json` and the run shows a warning.

## Search engines and AI answers

Built with every page:

- `sitemap-index.xml` (English and French pages paired, English as x-default) and `robots.txt`, which allows every crawler, AI search crawlers included.
- In each page's `<head>`: canonical address, hreflang, Open Graph and X card tags, and structured data (JSON-LD: Organization, WebSite, WebPage or FAQPage, BreadcrumbList, and SoftwareApplication on the home and download pages). The FAQ structured data is read from the FAQ page itself.
- `llms.txt` and `llms-full.txt` (https://llmstxt.org), made from the built pages. Only the short factual summary at the top is written by hand, in `integrations/llms.mjs`: update it when a fact changes (platforms, engine, status).

### Share images

Each inner page has its own 1200×630 image with its headline (`public/img/og/`), in the style of the brand kit; the home page uses `img/og.png` and `img/og-fr.png`. After changing a page headline:

```sh
npm run build && npm run og && npm run build
```

(`npm run og` needs Chromium: set `CHROMIUM=/path/to/chrome`, or have Playwright's in `~/.cache/ms-playwright`.)

### Checks before pushing

```sh
npm run build && npm run check
```

`npm run check` reads `dist/` and fails on: a missing or inconsistent title, description, canonical, hreflang (both directions), Open Graph or X card tag; a share image that is not absolute https, missing from `dist/` or not 1200×630; structured data that does not parse or lacks the fields Google requires (FAQPage, SoftwareApplication, BreadcrumbList, Organization); a broken internal link or anchor, or one ending in `.html`; a page that does not link to every other page of its language.

### SEO checklist after deploy

1. **Google Search Console** (https://search.google.com/search-console): add a URL-prefix property for `https://getoverdesk.com/` (or a Domain property for `getoverdesk.com`, checked with a DNS TXT record). Choose the HTML tag method, paste the `content` value into `VERIFICATION.google` in `src/config.ts`, push, wait for the deploy, then click Verify.
2. **Bing Webmaster Tools** (https://www.bing.com/webmasters): add the site, choose the meta tag method, paste the value into `VERIFICATION.bing`, push, then verify. (Bing can also import the site from Search Console.)
3. In both, **submit the sitemap**: `https://getoverdesk.com/sitemap-index.xml`.
4. In Search Console, run **URL inspection** on the home page and request indexing; check that the French pages appear under International targeting (hreflang) after a few days.
5. Check the structured data with the Rich Results Test (https://search.google.com/test/rich-results) and https://validator.schema.org on the home, FAQ and download pages.
6. **IndexNow** (Bing, Yandex and others) lets a site announce new or changed pages at once. It needs a key file at the site root: create a key at https://www.bing.com/indexnow, save it as `public/<key>.txt` containing the key, deploy, then send changed URLs with `curl "https://api.indexnow.org/indexnow?url=https://getoverdesk.com/download&key=<key>"`. Optional: the sitemap is enough for a site this size.
7. If the site moves to its own domain, change `SITE` in `src/config.ts` and `site` follows everywhere (canonical, hreflang, sitemap, robots, Open Graph, llms.txt).
