// The reading pages: Punjabi page, tool pages, About, Privacy and What's new.
import { test, expect } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import { offline } from './helpers.js';

const SITE = 'https://gurpartapca-commits.github.io/bolo-word/';
const VERSION = JSON.parse(readFileSync('package.json', 'utf8')).version.replace(/\.0$/, '');
const PAGES = {
  'pa/index.html': 'pa', 'anmollipi-to-unicode.html': 'en', 'punjabi-spell-check.html': 'en', 'punjabi-grammar-check.html': 'en',
  'punjabi-voice-typing-in-word.html': 'en',
  'how-to-type-punjabi-by-voice.html': 'en', 'convert-anmollipi-to-unicode-in-word.html': 'en', 'about.html': 'en', 'privacy.html': 'en', 'changelog.html': 'en',
};

test('every reading page is complete for search engines, and its links work', async ({ page }) => {
  await offline(page);
  const checked = new Set();
  for (const [file, lang] of Object.entries(PAGES)) {
    await page.goto(file);
    expect(await page.locator('html').getAttribute('lang'), file).toBe(lang);
    expect((await page.title()).length, file).toBeGreaterThan(15);
    expect((await page.locator('meta[name="description"]').getAttribute('content')).length, file).toBeGreaterThan(60);
    expect(await page.locator('link[rel="canonical"]').getAttribute('href'), file).toBe(SITE + file.replace(/index\.html$/, ''));
    await expect(page.locator('h1'), file).toHaveCount(1);
    for (const s of await page.locator('script[type="application/ld+json"]').allTextContents()) JSON.parse(s);
    // the shared style really loaded
    expect(await page.locator('.sheet').evaluate((el) => getComputedStyle(el).borderRadius), file).toBe('14px');
    // every link to our own site leads to a published file
    const links = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.href));
    for (const href of links) {
      const u = new URL(href);
      if (!u.href.startsWith(new URL('/', page.url()).href) || checked.has(u.pathname)) continue;
      checked.add(u.pathname);
      expect((await page.request.get(u.pathname)).ok(), `${file} links to ${u.pathname}`).toBe(true);
    }
  }
});

test('the English and Punjabi pages point to each other, and the sitemap lists every page', async ({ page }) => {
  await offline(page);
  for (const p of ['index.html', 'pa/index.html']) {
    await page.goto(p);
    const alt = Object.fromEntries(await page.locator('link[rel="alternate"][hreflang]').evaluateAll((ls) => ls.map((l) => [l.hreflang, l.href])));
    expect(alt, p).toEqual({ en: SITE, pa: SITE + 'pa/', 'x-default': SITE });
  }
  const sitemap = await (await page.request.get('sitemap.xml')).text();
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const file of Object.keys(PAGES)) expect(locs, file).toContain(SITE + file.replace(/index\.html$/, ''));
  for (const loc of locs) expect(existsSync('_site/' + (loc.slice(SITE.length) || 'index.html').replace(/\/$/, '/index.html')), loc).toBe(true);
});

test('the main page links to the new pages, Help shows the current version, What\'s new lists it', async ({ page }) => {
  await offline(page);
  await page.goto('index.html');
  for (const f of ['about.html', 'privacy.html', 'changelog.html', 'pa/', 'anmollipi-to-unicode.html', 'punjabi-spell-check.html', 'punjabi-grammar-check.html', 'punjabi-voice-typing-in-word.html'])
    await expect(page.locator(`a[href="${f}"]`).first(), f).toBeAttached();
  await expect(page.locator('#helpVersion')).toHaveText(VERSION);
  await page.goto('changelog.html');
  await expect(page.locator(`#v${VERSION.replace('.', '\\.')} h2`)).toHaveText(`Version ${VERSION}`);
});

test('the old-font converter works on its own page, both ways', async ({ page }) => {
  await offline(page);
  await page.goto('anmollipi-to-unicode.html');
  await page.fill('#src', 'pMjwbI bolI');
  await expect(page.locator('#out')).toHaveValue('ਪੰਜਾਬੀ ਬੋਲੀ');
  // text from a PDF with ਿ before its letter
  await page.fill('#src', 'ਿਕਸਾਨ ਨੇ ਿਕਹਾ');
  await expect(page.locator('#out')).toHaveValue('ਕਿਸਾਨ ਨੇ ਕਿਹਾ');
  await expect(page.locator('#status')).toContainText('PDF');
  // a paste from Word names the font: it is picked automatically
  await page.fill('#src', '');
  await page.evaluate(() => {
    const dt = new DataTransfer();
    dt.setData('text/plain', 'pMjwbI'); dt.setData('text/html', '<span style="font-family:Asees">pMjwbI</span>');
    document.getElementById('src').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true }));
  });
  await expect(page.locator('#enc')).toHaveValue('asees');
  // and back from Unicode to AnmolLipi
  await page.selectOption('#enc', 'anmollipi');
  await page.click('#dirOut');
  await page.fill('#src', 'ਪੰਜਾਬੀ ਬੋਲੀ');
  await expect(page.locator('#out')).toHaveValue('pMjwbI bolI');
});

test('Bolo is open source with a licence, and credits its sources', async () => {
  expect(readFileSync('LICENSE', 'utf8')).toMatch(/^MIT License/);
  expect(JSON.parse(readFileSync('package.json', 'utf8')).license).toBe('MIT');
  const notices = readFileSync('THIRD_PARTY_NOTICES.md', 'utf8');
  for (const f of ['mahan-kosh-words.js', 'punjabi-common-words.js', 'classical-words.js', 'literary-words.js', 'gender-words.js', 'legacy-fonts.js'])
    expect(notices, f).toContain(f);
  expect(notices).toContain('Punjabi University');
});

test('screenshots load and are described', async ({ page }) => {
  await offline(page);
  for (const f of ['punjabi-spell-check.html', 'punjabi-grammar-check.html', 'punjabi-voice-typing-in-word.html', 'about.html', 'pa/index.html']) {
    await page.goto(f);
    const img = page.locator('.shot img');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el) => el.naturalWidth), f).toBeGreaterThan(300);
    expect((await img.getAttribute('alt')).length, f).toBeGreaterThan(30);
  }
});
