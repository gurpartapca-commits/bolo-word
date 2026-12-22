// Search engines, AI assistants and link previews.
import { test, expect } from '@playwright/test';
import { offline } from './helpers.js';

test('web page has search, social and structured data', async ({ page }) => {
  await offline(page);
  await page.goto('index.html');
  await expect(page).toHaveTitle(/Punjabi Voice Typing.*Gurmukhi Dictation/);
  const meta = (sel) => page.locator(sel).getAttribute('content');
  expect(await meta('meta[name="description"]')).toMatch(/Punjabi voice typing.*Gurmukhi.*Mahan Kosh/);
  expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe('https://gurpartapca-commits.github.io/bolo-word/');
  expect(await meta('meta[property="og:image"]')).toMatch(/assets\/og-image\.png$/);
  expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(ld[0]['@type']).toBe('WebApplication');
  expect(ld[0].featureList.length).toBeGreaterThan(10);
  expect(ld[1]['@type']).toBe('FAQPage');
  await expect(page.locator('#aboutTitle')).toContainText('Gurmukhi dictation');
  for (const f of ['assets/og-image.png', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png', 'llms.txt'])
    expect((await page.request.get(f)).ok(), f).toBe(true);
  const manifest = await (await page.request.get('site.webmanifest')).json();
  expect(manifest.short_name).toBe('Bolo Punjabi');
  const sitemap = await (await page.request.get('sitemap.xml')).text();
  expect(sitemap).toMatch(/<lastmod>\d{4}-\d\d-\d\d<\/lastmod>/);
  expect(sitemap).not.toContain('__LASTMOD__');
});

test('Word-only pages stay out of search results', async ({ page }) => {
  for (const p of ['taskpane.html', 'listen.html', 'commands.html']) {
    const html = await (await page.request.get(p)).text();
    expect(html, p).toContain('<meta name="robots" content="noindex" />');
  }
});

test('Google Search Console verification file is published unchanged', async ({ page }) => {
  const res = await page.request.get('google63005edf68a463dc.html');
  expect(res.ok()).toBe(true);
  expect(await res.text()).toBe('google-site-verification: google63005edf68a463dc.html');
});
