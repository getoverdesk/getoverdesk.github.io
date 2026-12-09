/*
  Overdesk site settings.

  Social accounts: paste the full address of each account between the quotes.
  The footer shows a link for every filled-in line; an empty line shows nothing.
  E-mail addresses: change them here and every page follows (the pages also
  carry the current addresses, so they stay readable if scripts are off).
  No other change is needed.
*/
window.OVERDESK_CONFIG = {
  // Public repository whose releases the download buttons point to
  // (https://github.com/<repo>/releases/download/<tag>/<file>). The build
  // (src/lib/site.ts and scripts/release.mjs) reads this line too: rebuild after a change.
  repo: 'getoverdesk/overdesk',
  social: {
    bluesky: 'https://bsky.app/profile/getoverdesk.bsky.social',
    mastodon: 'https://fediscience.org/@getoverdesk',
    x: 'https://x.com/getoverdesk',
    linkedin: 'https://www.linkedin.com/company/getoverdesk',
    youtube: 'https://www.youtube.com/@getoverdesk'
  },
  // Addresses shown in the footer, the FAQ and the privacy pages.
  email: {
    contact: 'contact@getoverdesk.com',
    support: 'support@getoverdesk.com',
    security: 'security@getoverdesk.com'
  }
};
