// Site-wide settings. Changing the address of the site is a one-line change here.

/** Public address of the site, without a trailing slash. */
export const SITE = 'https://getoverdesk.com';

/**
 * Search engine verification (see README, "SEO checklist after deploy").
 * Paste only the content value of the meta tag each service gives you, e.g.
 * google: 'AbC123…' for <meta name="google-site-verification" content="AbC123…">.
 * Empty values add nothing to the pages.
 */
export const VERIFICATION = {
  google: '',
  bing: '',
};

/** X (Twitter) account shown in link previews. */
export const TWITTER = '@getoverdesk';

/** GitHub organization, listed in the structured data next to the social accounts. */
export const GITHUB_ORG = 'https://github.com/getoverdesk';

/** Contact address in the structured data. */
export const ORG_EMAIL = 'contact@getoverdesk.com';

/**
 * Cloudflare Web Analytics site token (Cloudflare dashboard → Analytics & Logs →
 * Web Analytics → Add a site → getoverdesk.com → copy the token from the snippet).
 * Counts visits without cookies. Empty = no script on any page, and the privacy
 * pages keep saying there is no audience measurement.
 */
export const CF_ANALYTICS_TOKEN = '6f09ad4dc27e44c8a5e7a609f7699c35';
