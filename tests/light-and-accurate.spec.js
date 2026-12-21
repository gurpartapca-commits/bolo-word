// Lighter loading and Mahan Kosh-based accuracy (web page and Word panel).
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, fakeOffice, offline, setText } from './helpers.js';

const fontRequests = (page) => { const seen = []; page.on('request', (r) => { if (r.url().includes('fonts.googleapis.com/css2')) seen.push(decodeURIComponent(r.url())); }); return seen; };
const families = (urls) => urls.flatMap((u) => [...u.matchAll(/family=([^:&]+)/g)].map((m) => m[1].replace(/\+/g, ' ')));

test('web page asks for 3 font families at first (was 12); others only when chosen', async ({ page }) => {
  const seen = fontRequests(page);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  expect(families(seen).sort()).toEqual(['Mukta Mahee', 'Noto Sans Gurmukhi', 'Tiro Gurmukhi']);
  await page.click('#langPills button[data-lang="ur"]');
  await expect.poll(() => families(seen)).toContain('Noto Nastaliq Urdu');
});

test('web page is usable before the dictionary has finished loading', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  let release; const gate = new Promise((r) => { release = r; });
  await page.route(/mahan-kosh-words\.js/, async (route) => { await gate; route.continue(); });
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText("Loading Bhai Kahan Singh Nabha's Mahan Kosh");
  await setText(page, '#transcript', '');
  await page.click('#mic');
  await page.evaluate(() => __say('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਡੰਡੀ'));
  await expect(page.locator('#transcript')).toHaveValue('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।');          // dictation works straight away
  release();
  await expect(page.locator('#vocabStat')).toContainText("Based on Bhai Kahan Singh Nabha's Mahan Kosh (76,237 words)");
});

for (const where of ['web page', 'Word panel']) {
  test(`${where}: Mahan Kosh abbreviations are never offered as replacements, and never flagged`, async ({ page, context }) => {
    await context.grantPermissions(['microphone']);
    await page.addInitScript(FAKE_SPEECH);
    let chips;
    if (where === 'web page') {
      await offline(page);
      await page.goto('index.html');
      await expect(page.locator('#vocabStat')).toContainText('76,237');
      await setText(page, '#transcript', 'ਸਂ ਕ੍ਰੀ ਵੀ਼ ਸੰ ਵਿ ਮਃ');
      await page.click('#checkBtn');
      chips = '#unknownList .chip:not(.add):not(.skip)';
    } else {
      await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
      await page.goto('taskpane.html');
      await expect(page.locator('#vocabStat')).toContainText('76,237');
      await page.evaluate(() => { __doc.text = 'ਸਂ ਕ੍ਰੀ ਵੀ਼ ਸੰ ਵਿ ਮਃ'; });
      await page.click('#checkBtn');
      chips = '#unknownList .chip:not(.small)';
    }
    await expect(page.locator('#unknownList .w')).toHaveText(['ਸਂ', 'ਕ੍ਰੀ', 'ਵੀ਼']);   // ਸੰ ਵਿ ਮਃ stay accepted
    const offered = await page.locator(chips).allTextContents();
    for (const a of ['ਸੰ', 'ਵਿ', 'ਕ੍ਰਿ', 'ਮਃ', 'ਫ਼ਾ', 'ਅ਼']) expect(offered).not.toContain(a);
    expect(offered).toEqual(expect.arrayContaining(['ਸੀ', 'ਸ੍ਰੀ', 'ਵੀ']));
  });
}

test('Word panel loads Hindi and Urdu fonts only when those languages are chosen', async ({ page }) => {
  const seen = fontRequests(page);
  await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
  await page.goto('taskpane.html');
  await expect(page.locator('#mic')).toBeEnabled();
  expect(families(seen).sort()).toEqual(['Noto Sans Gurmukhi', 'Tiro Gurmukhi']);
  await page.click('#langs button[data-lang="hi"]');
  await expect.poll(() => families(seen)).toContain('Noto Sans Devanagari');
});
