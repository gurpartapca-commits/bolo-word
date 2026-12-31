// Builds the folder that GitHub Pages publishes: node scripts/build.mjs [--out _site]
//
// - Copies only the site's own files (no tests, no workflow files).
// - Checks every page carries the version from package.json, so a release can't go out half-updated.
// - Stamps each page with that version plus the commit (e.g. 2.1+3e85e78) and adds it to script
//   addresses, so browsers and Word fetch fresh files after every update instead of old cached ones.
import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import path from 'node:path';

const args = process.argv.slice(2);
const out = path.resolve(args.includes('--out') ? args[args.indexOf('--out') + 1] : '_site');

const SITE_FILES = [
  'index.html', 'taskpane.html', 'listen.html', 'commands.html',
  'bridge.js', 'gurmukhi-rules.js', 'grammar.js', 'sw.js', 'mahan-kosh-words.js', 'punjabi-common-words.js', 'literary-words.js', 'classical-words.js', 'gender-words.js', 'legacy-fonts.js', 'manifest.xml', '.nojekyll',
  'site.css', 'about.html', 'privacy.html', 'changelog.html',
  'anmollipi-to-unicode.html', 'punjabi-spell-check.html', 'punjabi-grammar-check.html', 'punjabi-voice-typing-in-word.html',
  'how-to-type-punjabi-by-voice.html', 'convert-anmollipi-to-unicode-in-word.html',
  'sitemap.xml', 'llms.txt', 'site.webmanifest', 'ard.json', 'agent-skill.md',
  'google63005edf68a463dc.html',   // Google Search Console ownership check: keep this file
];
const PAGES = ['index.html', 'taskpane.html', 'listen.html'];

const pkg = JSON.parse(await readFile('package.json', 'utf8'));
// 2.1.0 -> "2.1", 2.1.3 -> "2.1.3": the version people see.
export const displayVersion = (v) => v.replace(/\.0$/, '');
const version = displayVersion(pkg.version);

let sha = (process.env.GITHUB_SHA || '').slice(0, 7);
if (!sha) { try { sha = execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { sha = 'local'; } }
const stamp = `${version}+${sha}`;

// ---- consistency check: every page must already say this version ----
const problems = [];
for (const page of PAGES) {
  const html = await readFile(page, 'utf8');
  const tags = [...html.matchAll(/data-bolo-version="([^"]+)"/g)].map((m) => m[1]).filter((v) => !v.includes('(['));
  if (!tags.length) problems.push(`${page}: no data-bolo-version`);
  for (const v of tags) if (v !== version) problems.push(`${page}: data-bolo-version="${v}" but package.json says ${version}`);
  for (const m of html.matchAll(/\?v=([0-9][0-9A-Za-z.\-]*)/g)) if (m[1] !== version) problems.push(`${page}: ?v=${m[1]} but package.json says ${version}`);
}
if (problems.length) {
  console.error('Version numbers disagree. Update them all to ' + version + ':\n  ' + problems.join('\n  '));
  process.exit(1);
}

// ---- copy and stamp ----
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const f of SITE_FILES) await cp(f, path.join(out, f));
await cp('assets', path.join(out, 'assets'), { recursive: true });
await cp('pa', path.join(out, 'pa'), { recursive: true });   // the Punjabi-language page

// sitemap: the date of the commit being published
let lastmod = new Date().toISOString().slice(0, 10);
try { lastmod = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || lastmod; } catch {}
await writeFile(path.join(out, 'sitemap.xml'), (await readFile('sitemap.xml', 'utf8')).replaceAll('__LASTMOD__', lastmod));

for (const page of PAGES) {
  let html = await readFile(path.join(out, page), 'utf8');
  html = html.replaceAll(`data-bolo-version="${version}"`, `data-bolo-version="${stamp}"`)
             .replaceAll(`?v=${version}"`, `?v=${encodeURIComponent(stamp)}"`);
  await writeFile(path.join(out, page), html);
}

console.log(`Built ${path.relative(process.cwd(), out) || out} — version ${stamp}`);
