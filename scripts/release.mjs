#!/usr/bin/env node
// Fills src/data/release.json with the latest public release of the app, read with
// the GitHub CLI (read-only):
//
//   npm run release              latest published release
//   npm run release -- v0.3.1    a given tag
//   SOURCE_REPO=owner/repo npm run release   read another repository
//
// No release yet: writes {"release": null} and the site shows "the first public
// release is on its way" instead of download links.
// Any other failure (network, gh missing, a release without every installer):
// leaves the file as it is and exits with an error, so the last committed data is used.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const OUT = new URL('../src/data/release.json', import.meta.url);
const CONFIG = new URL('../public/config.js', import.meta.url);
const SOURCE = process.env.SOURCE_REPO || readFileSync(CONFIG, 'utf8').match(/repo:\s*'([^']+)'/)[1];

// Which file is which (same patterns as public/main.js). Signatures, tarballs and latest.json match nothing.
const KINDS = {
  exe: /_x64-setup\.exe$/i,
  msi: /_x64_[^/]*\.msi$/i,
  dmg: /_universal\.dmg$/i,
  appimage: /_amd64\.AppImage$/i,
  deb: /_amd64\.deb$/i,
  rpm: /\.x86_64\.rpm$/i,
};

function write(release) {
  writeFileSync(OUT, JSON.stringify({ release }, null, 2) + '\n');
}

function fail(message) {
  console.error(`release: ${message}. Keeping src/data/release.json as it is.`);
  process.exit(1);
}

const tag = process.argv[2];
const args = ['release', 'view', ...(tag ? [tag] : []), '--repo', SOURCE, '--json', 'tagName,publishedAt,assets,isDraft'];
let data;
try {
  data = JSON.parse(execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
} catch (err) {
  const stderr = String(err.stderr || err.message || '');
  if (/release not found/i.test(stderr)) {
    write(null);
    console.log(`release: ${SOURCE} has no published release yet. Wrote {"release": null}.`);
    process.exit(0);
  }
  fail(`gh failed: ${stderr.trim() || err.message}`);
}

if (data.isDraft) fail(`${data.tagName} is still a draft`);
const assets = {};
for (const [kind, pattern] of Object.entries(KINDS)) {
  const a = data.assets.find((x) => pattern.test(x.name));
  if (a) assets[kind] = { name: a.name, size: a.size };
}
const missing = Object.keys(KINDS).filter((k) => !assets[k]);
if (missing.length) fail(`${data.tagName} lacks: ${missing.join(', ')}`);

write({ tag: data.tagName, version: data.tagName.replace(/^v/, ''), date: data.publishedAt, assets });
console.log(`release: wrote ${data.tagName} (${data.publishedAt.slice(0, 10)}).`);
