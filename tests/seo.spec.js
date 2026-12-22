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

test('privacy note is shown prominently and described for search engines', async ({ page }) => {
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#privacy')).toBeVisible();
  await expect(page.locator('#privacy')).toContainText('100% private');
  // It sits right under the text box: visible, but not taking the top of the page.
  const note = await page.locator('#privacy').boundingBox(), text = await page.locator('#transcript').boundingBox();
  expect(note.y).toBeGreaterThanOrEqual(text.y + text.height - 1);
  expect(note.y - (text.y + text.height)).toBeLessThan(40);
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(ld[1].mainEntity.some((q) => /private/i.test(q.name))).toBe(true);
});

test('AI agents: WebMCP tools are registered and work; ARD manifest and skill are published', async ({ page }) => {
  await page.addInitScript(() => {
    window.__tools = {};
    document.modelContext = { registerTool(t) { window.__tools[t.name] = t; return Promise.resolve(); } };
  });
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  const names = await page.evaluate(() => Object.keys(window.__tools).sort());
  expect(names).toEqual(['check_punjabi_grammar', 'check_punjabi_spelling', 'fix_punjabi_spelling', 'get_bolo_text', 'set_bolo_language', 'set_bolo_text']);
  const gram = await page.evaluate(async () => JSON.parse(await window.__tools.check_punjabi_grammar.execute({ text: 'ਮੈਂ ਨੂੰ ਪਤਾ ਹੈ' })));
  expect(gram.issues[0]).toMatchObject({ text: 'ਮੈਂ ਨੂੰ', fixes: ['ਮੈਨੂੰ'], certain: true });
  const check = await page.evaluate(async () => JSON.parse(await window.__tools.check_punjabi_spelling.execute({ text: 'ਹੰਜੂਆਂ ਪੰਜਾਬ ਮੈੰ' })));
  expect(check.unknownWords.map((u) => u.word)).toEqual(['ਹੰਜੂਆਂ', 'ਮੈੰ']);
  expect(check.unknownWords[0].suggestions[0]).toBe('ਹੰਝੂਆਂ');
  const fix = await page.evaluate(async () => JSON.parse(await window.__tools.fix_punjabi_spelling.execute({ text: 'ਹੰਜੂਆਂ ਦਾ ਦਰਮ' })));
  expect(fix.text).toBe('ਹੰਝੂਆਂ ਦਾ ਧਰਮ');
  await page.evaluate(async () => window.__tools.set_bolo_text.execute({ text: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ' }));
  await expect(page.locator('#transcript')).toHaveValue('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ');
  expect(JSON.parse(await page.evaluate(() => window.__tools.get_bolo_text.execute({}))).text).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ');
  await page.evaluate(() => window.__tools.set_bolo_language.execute({ language: 'hi' }));
  await expect(page.locator('#lang')).toHaveValue('hi');
  // the spelling tools still use Punjabi rules while the page shows Hindi
  const again = await page.evaluate(async () => JSON.parse(await window.__tools.check_punjabi_spelling.execute({ text: 'ਪੰਜਾਬ' })));
  expect(again.unknownWords).toEqual([]);

  expect(await page.locator('link[rel="ard"]').getAttribute('href')).toBe('ard.json');
  const ard = await (await page.request.get('ard.json')).json();
  expect(ard.entries[0].identifier).toMatch(/^urn:air:gurpartapca-commits\.github\.io:/);
  expect(ard.entries[0].representativeQueries.length).toBeGreaterThanOrEqual(2);
  expect((await page.request.get('agent-skill.md')).ok()).toBe(true);
});

test('the page does not jump while it loads on a phone (layout shift)', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 823 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.__cls)).toBeLessThan(0.05);
  await ctx.close();
});
