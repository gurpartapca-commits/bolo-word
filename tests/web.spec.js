// The Bolo web page (index.html): every feature, so an update can't quietly break one.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { FAKE_SPEECH, offline, setText } from './helpers.js';
import { readZip } from './zip.js';

const T = '#transcript';
const val = (page) => page.inputValue(T);

test.beforeEach(async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText("Based on Bhai Kahan Singh Nabha's Mahan Kosh (76,237 words)");
  await setText(page, T, '');
});

async function dictate(page, ...phrases) {
  await page.click('#mic');
  await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'true');
  for (const p of phrases) await page.evaluate((t) => __say(t), p);
  await page.click('#mic');
  await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'false');
}

test.describe('dictation', () => {
  test('spoken punctuation, spacing and live words', async ({ page }) => {
    await page.click('#mic');
    await page.evaluate(() => __hear('ਸਤਿ ਸ੍ਰੀ'));
    await expect(page.locator('.miccard #hearing')).toContainText('ਸਤਿ');
    await page.evaluate(() => { __say('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ ਡੰਡੀ'); __say('ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ'); });
    expect(await val(page)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ। ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?');
  });

  test('keeps listening when the speech connection drops', async ({ page }) => {
    await page.click('#mic');
    await page.evaluate(() => __say('ਪਹਿਲਾ'));
    for (let i = 0; i < 3; i++) { await page.evaluate(() => __drop()); await page.waitForTimeout(40); }
    await page.evaluate(() => __say('ਦੂਜਾ'));
    expect(await val(page)).toBe('ਪਹਿਲਾ ਦੂਜਾ');
    await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#banner')).toBeHidden();
  });

  test('prefers the guess made of real words', async ({ page }) => {
    await page.click('#mic');
    await page.evaluate(() => __say('', ['ਅਜ ਮੋਸਮ ਸੋਹਨਾ', 'ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ']));
    expect(await val(page)).toBe('ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ');
  });

  test('Ctrl+M starts and stops; text goes in at the cursor', async ({ page }) => {
    await setText(page, T, 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ');
    await page.evaluate(() => { const t = document.getElementById('transcript'); t.focus(); t.setSelectionRange(0, 0); t.dispatchEvent(new Event('click')); });
    await page.keyboard.press('Control+m');
    await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'true');
    await page.evaluate(() => __say('ਪਹਿਲਾਂ'));
    await page.keyboard.press('Control+m');
    await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'false');
    expect(await val(page)).toBe('ਪਹਿਲਾਂ ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ');
    await expect(page.locator('#count')).toContainText('4 words');
  });

  test('Gurmukhi numerals', async ({ page }) => {
    await page.check('#numerals');
    await dictate(page, '2026');
    expect(await val(page)).toBe('੨੦੨੬');
  });

  test('English: capitals, punctuation, filler words, accent', async ({ page }) => {
    await page.click('#langPills button[data-lang="en"]');
    await expect(page.locator('#enAccent')).toBeVisible();
    await page.selectOption('#enAccent', 'en-US');
    await dictate(page, 'um hello there comma how are you question mark', 'uh fine');
    expect(await val(page)).toBe('Hello there, how are you? Fine');
    expect((await page.evaluate(() => __starts)).at(-1)).toBe('en-US');
    await page.click('#langPills button[data-lang="hi"]');
    expect(await page.evaluate(() => document.getElementById('transcript').lang)).toBe('hi');
    await expect(page.locator('#enAccent')).toBeHidden();
  });

  test('clear explains a blocked microphone and offers the setup test', async ({ page }) => {
    await page.click('#mic');
    await expect(page.locator('#status')).toContainText('Listening');
    await page.evaluate(() => __fail('not-allowed'));
    await expect(page.locator('#banner')).toContainText('Microphone');
    await expect(page.locator('#banner button')).toHaveText('Test my setup');
  });
});

test.describe('editing tools', () => {
  test('punctuation buttons and undo last phrase', async ({ page }) => {
    await dictate(page, 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ');
    await page.click('#marks button:nth-child(1)');
    expect(await val(page)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।');
    await page.click('#marks button:last-child');
    await page.evaluate(() => { const t = document.getElementById('transcript'); t.focus(); t.setSelectionRange(t.value.length, t.value.length); });
    await page.keyboard.type('ਮੈਂ ਲਿਖਿਆ');
    await page.evaluate(() => document.getElementById('transcript').dispatchEvent(new Event('click')));
    await dictate(page, 'ਗਲਤ ਸੁਣਿਆ');
    expect(await val(page)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।\nਮੈਂ ਲਿਖਿਆ ਗਲਤ ਸੁਣਿਆ');
    await page.click('#undoBtn');
    expect(await val(page)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।\nਮੈਂ ਲਿਖਿਆ');           // your own typing stays
    await page.keyboard.press('Control+Shift+Z');
    expect(await val(page)).toBe('।\nਮੈਂ ਲਿਖਿਆ');
    await expect(page.locator('#undoBtn')).toBeDisabled();
  });

  test('copy, text file, print', async ({ page }) => {
    await setText(page, T, 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ।');
    await page.click('#copyBtn');
    expect(await page.evaluate(() => __copied)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ।');
    const [txt] = await Promise.all([page.waitForEvent('download'), page.click('#txtBtn')]);
    expect(txt.suggestedFilename()).toMatch(/\.txt$/);
    expect(readFileSync(await txt.path(), 'utf8').replace(/^\uFEFF/, '')).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ।');
    await page.click('#pdfBtn');
    expect(await page.evaluate(() => __printed)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ।');
  });

  test('Word download is a real .docx with the right text and font', async ({ page }) => {
    await setText(page, T, 'ਪਹਿਲੀ ਸਤਰ & <ਟੈਸਟ>\nਦੂਜੀ ਸਤਰ\n\nਨਵਾਂ ਪੈਰਾ');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#docBtn')]);
    expect(dl.suggestedFilename()).toMatch(/\.docx$/);
    const files = readZip(readFileSync(await dl.path()));
    expect(Object.keys(files).sort()).toEqual(['[Content_Types].xml', '_rels/.rels', 'word/document.xml']);
    const xml = files['word/document.xml'];
    expect(xml).toContain('w:cs="Raavi"');
    const paras = [...xml.matchAll(/<w:p>(.*?)<\/w:p>/g)].map((p) => [...p[1].matchAll(/<w:t[^>]*>(.*?)<\/w:t>/g)].map((t) => t[1]).join('|'));
    expect(paras).toEqual(['ਪਹਿਲੀ ਸਤਰ &amp; &lt;ਟੈਸਟ&gt;|ਦੂਜੀ ਸਤਰ', 'ਨਵਾਂ ਪੈਰਾ']);
  });

  test('settings are remembered after reload', async ({ page }) => {
    await page.evaluate(() => { const s = document.getElementById('size'); s.value = 30; s.dispatchEvent(new Event('input')); });
    await page.click('#themeBtn');
    await setText(page, T, 'ਸੰਭਾਲ ਕੇ ਰੱਖੋ');
    await page.waitForTimeout(400);
    await page.reload();
    await expect(page.locator(T)).toHaveValue('ਸੰਭਾਲ ਕੇ ਰੱਖੋ');
    expect(await page.evaluate(() => document.getElementById('transcript').style.fontSize)).toBe('30px');
    expect(await page.evaluate(() => document.documentElement.getAttribute('data-theme'))).toBe('light');
  });
});

test.describe('vocabulary', () => {
  test('flags real mishearings, not everyday words; replace everywhere; my words', async ({ page }) => {
    await setText(page, T, 'ਮੈਂ ਸੁਣਿਆ ਉਹ ਘਰ ਗਿਆ। ਕੀ ਤੁਸੀਂ ਵਿਹਲੇ ਹੋ? ਮੋਸਮ ਠੰਡਾ ਮੋਸਮ ਹਰਪ੍ਰੀਤ');
    await page.click('#checkBtn');
    await expect(page.locator('#unknownList .w')).toHaveText(['ਮੋਸਮ', 'ਹਰਪ੍ਰੀਤ']);
    await page.locator('#unknownList li', { hasText: 'ਮੋਸਮ' }).locator('.chip:not(.add):not(.skip)').first().click();
    expect((await val(page)).match(/ਮੌਸਮ/g)).toHaveLength(2);
    await page.locator('#unknownList li', { hasText: 'ਹਰਪ੍ਰੀਤ' }).locator('.chip.add').click();
    expect(await page.evaluate(() => localStorage.getItem('bolo.myWords.pa'))).toContain('ਹਰਪ੍ਰੀਤ');
    await expect(page.locator('#vocabStat')).toContainText('literary words');
  });

  test('auto-fix one-letter slips (look-alike letters count as close)', async ({ page }) => {
    await page.check('#autofix');
    await dictate(page, 'ਬਹੁਤ ਸੋਹਣਾ ਮੋਸਮ');
    expect(await val(page)).toBe('ਬਹੁਤ ਸੋਹਣਾ ਮੌਸਮ');
  });

  test('learns words kept in text you copy, when turned on', async ({ page }) => {
    await page.check('#autolearn');
    await setText(page, T, 'ਅੱਜ ਬਟੌਹੇ ਗਿਆ');
    await page.click('#copyBtn');
    await expect.poll(() => page.evaluate(() => localStorage.getItem('bolo.myWords.pa') || '')).toContain('ਬਟੌਹੇ');
  });
});

test.describe('history', () => {
  test('clear keeps text in History; search, open, delete, undo delete', async ({ page }) => {
    await setText(page, T, 'ਪਹਿਲਾ ਨੋਟ ਬਾਜ਼ਾਰ');
    await page.waitForTimeout(400);
    await page.click('#clearBtn');
    await expect(page.locator(T)).toHaveValue('');
    await setText(page, T, 'ਦੂਜਾ ਨੋਟ');
    await page.waitForTimeout(400);
    await page.click('#historyBtn');
    await expect(page.locator('#histList li')).toHaveCount(2);
    await page.fill('#histSearch', 'ਬਾਜ਼ਾਰ');
    await expect(page.locator('#histList li')).toHaveCount(1);
    await page.locator('#histList li .btn.primary').click();
    await expect(page.locator(T)).toHaveValue('ਪਹਿਲਾ ਨੋਟ ਬਾਜ਼ਾਰ');
    await page.click('#historyBtn');
    await page.fill('#histSearch', 'ਦੂਜਾ');
    await page.locator('#histList li .btn.ghost-danger').click();
    expect(await page.evaluate(() => localStorage.getItem('bolo.history'))).not.toContain('ਦੂਜਾ');
    await page.click('#toastAction');                                  // undo is clickable above the window
    expect(await page.evaluate(() => localStorage.getItem('bolo.history'))).toContain('ਦੂਜਾ');
  });

  test('a text saved by an older version carries over', async ({ page }) => {
    await page.evaluate(() => { localStorage.clear(); localStorage.setItem('bolo.draft', JSON.stringify('ਪੁਰਾਣਾ ਲਿਖਿਆ')); });
    await page.reload();
    await expect(page.locator(T)).toHaveValue('ਪੁਰਾਣਾ ਲਿਖਿਆ');
    expect(await page.evaluate(() => localStorage.getItem('bolo.history'))).toContain('ਪੁਰਾਣਾ');
  });
});

test.describe('setup and updates', () => {
  test('Test my setup checks browser, microphone, sound and speech', async ({ page }) => {
    await page.evaluate(() => { window.__autoSay = 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ'; });
    await page.click('#testBtn');
    await page.click('#testRun');
    await expect(page.locator('#testSteps li[data-id="service"]')).toHaveClass(/ok|warn|bad/, { timeout: 20_000 });
    for (const id of ['browser', 'mic', 'level', 'service']) await expect(page.locator(`#testSteps li[data-id="${id}"]`)).toHaveClass(/ok|warn/);
    await expect(page.locator('#testSteps li[data-id="service"] .msg')).toContainText('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ');
  });

  test('shows the version, and a notice when a newer version is published', async ({ page }) => {
    const live = await page.evaluate(() => document.documentElement.dataset.boloVersion);
    expect(live).toMatch(/^\d+\.\d+(\.\d+)?\+\w+$/);                   // stamped by the build
    await expect(page.locator('#verTag')).toHaveText('v' + live.split('+')[0]);
    await page.route('**/index.html', async (route) => {
      const res = await route.fetch();
      route.fulfill({ response: res, body: (await res.text()).replace(`data-bolo-version="${live}"`, 'data-bolo-version="99.0+newer"') });
    });
    await page.waitForTimeout(4500);                                    // the page checks a few seconds after opening
    await expect(page.locator('#updateNote')).toBeVisible();
  });

  test('help opens; no page errors anywhere', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.reload();
    await page.click('#helpBtn');
    await expect(page.locator('#cmdTable')).toContainText('ਡੰਡੀ');
    await page.click('#helpDlg [data-close]');
    await dictate(page, 'ਠੀਕ ਹੈ');
    expect(errors).toEqual([]);
  });
});

test('index.html#test opens Test my setup straight away', async ({ page }) => {
  await page.goto('about:blank');                                      // a real new visit, not just a #change
  await page.goto('index.html#test');
  await expect(page.locator('#testDlg')).toBeVisible();
});
