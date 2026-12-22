// Punjabi grammar check (grammar.js): sure fixes while speaking, suggestions in the Grammar panel,
// and nothing flagged in correct Punjabi.
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, fakeOffice, offline, setText } from './helpers.js';

const T = '#transcript';

async function openWeb(page, context) {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await setText(page, T, '');
}
async function dictate(page, ...phrases) {
  await page.click('#mic');
  await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'true');
  for (const p of phrases) await page.evaluate((t) => __say(t), p);
  await page.click('#mic');
  await expect(page.locator('#mic')).toHaveAttribute('aria-pressed', 'false');
}

test('web page: sure grammar slips are fixed while speaking, even across phrases, and Undo restores what was said', async ({ page, context }) => {
  await openWeb(page, context);
  await dictate(page, 'ਮੈਂ', 'ਨੂੰ ਪਤਾ ਹੈ ਕਿ ਤੁਸੀਂ ਦਾ ਘਰ ਦੂਰ ਹੈ');
  await expect(page.locator(T)).toHaveValue('ਮੈਨੂੰ ਪਤਾ ਹੈ ਕਿ ਤੁਹਾਡਾ ਘਰ ਦੂਰ ਹੈ');
  await page.click('#undoBtn');
  await expect(page.locator(T)).toHaveValue('ਮੈਂ');
  // Switched off, nothing changes.
  await page.locator('#grammarfix').uncheck();
  await setText(page, T, '');
  await dictate(page, 'ਮੈਂ ਨੂੰ ਪਤਾ ਹੈ');
  await expect(page.locator(T)).toHaveValue('ਮੈਂ ਨੂੰ ਪਤਾ ਹੈ');
});

test('web page: the Grammar panel suggests fixes, applies them, tidies spacing and can ignore', async ({ page, context }) => {
  await openWeb(page, context);
  await setText(page, T, 'ਮੈਂ ਘਰ ਜਾਂਦਾ ਹੈ। ਅਸੀਂ ਕੱਲ੍ਹ ਆਵਾਂਗਾ। ਮੁੰਡਾ ਨੂੰ ਬੁਲਾਓ । ਇਹ ਮੇਰੀ ਦੀ ਦੀ ਕਿਤਾਬ ਹੈ');
  await page.click('#grammarBtn');
  const row = (t) => page.locator('#grammarList li').filter({ has: page.locator('mark', { hasText: t }) });
  await expect(page.locator('#grammarSum')).toContainText('suggestion');
  await expect(row('ਜਾਂਦਾ ਹੈ').locator('.chip').first()).toHaveText('ਜਾਂਦਾ ਹਾਂ');
  await expect(row('ਆਵਾਂਗਾ').locator('.chip').first()).toHaveText('ਆਵਾਂਗੇ');
  await expect(row('ਮੁੰਡਾ').locator('.chip').first()).toHaveText('ਮੁੰਡੇ');
  await expect(row('ਦੀ ਦੀ').locator('.chip').first()).toHaveText('ਦੀ');
  await row('ਜਾਂਦਾ ਹੈ').locator('.chip').first().click();
  await expect(page.locator(T)).toHaveValue(/^ਮੈਂ ਘਰ ਜਾਂਦਾ ਹਾਂ।/);
  // Spacing is one grouped item.
  await page.locator('#grammarList li', { hasText: 'Spacing and ।' }).locator('.chip').click();
  await expect(page.locator(T)).toHaveValue(/ਬੁਲਾਓ। ਇਹ/);
  // Ignore removes a suggestion without changing the text.
  await row('ਮੁੰਡਾ').locator('.chip.skip').click();
  await expect(row('ਮੁੰਡਾ')).toHaveCount(0);
  await expect(page.locator(T)).toHaveValue(/ਮੁੰਡਾ ਨੂੰ/);
});

test('web page: correct Punjabi gets no grammar suggestions', async ({ page, context }) => {
  await openWeb(page, context);
  await setText(page, T, 'ਮੈਂ ਖਾਣਾ ਖਾਧਾ ਹੈ। ਮੈਂ ਦੇ ਦਿਆਂਗਾ। ਤੁਸੀਂ ਕਰਨਾ ਹੈ। ਕਰਦੇ ਕਰਦੇ ਥੱਕ ਗਏ। ਡਾ. ਸਿੰਘ ਆਏ। ਮੈਂ ਸੋਚਿਆ ਉਹ ਆਵੇਗਾ। ਲੋਕ ਸਭਾ ਦੀਆਂ ਚੋਣਾਂ ਹੋਈਆਂ। ਤੁਸੀਂ ਕਿੱਥੇ ਜਾ ਰਹੇ ਹੋ?');
  await page.click('#grammarBtn');
  await expect(page.locator('#grammarSum')).toHaveText('No grammar problems found ✓');
});

test('Word panel: sure fixes go into the document, and the Grammar check fixes the right place', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
  await page.goto('taskpane.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await page.click('#mic');
  await expect(page.locator('#status')).toContainText('Listening');
  await page.evaluate(() => __say('ਤੁਸੀਂ ਦਾ ਘਰ ਕਿੱਥੇ ਹੈ'));
  await expect.poll(() => page.evaluate(() => __doc.text)).toContain('ਤੁਹਾਡਾ ਘਰ ਕਿੱਥੇ ਹੈ');
  await page.click('#mic');
  await page.evaluate(() => { __doc.text = 'ਉਹ ਘਰ ਜਾਂਦਾ ਹੈ। ਮੈਂ ਘਰ ਜਾਂਦਾ ਹੈ।'; });
  await page.click('#grammarBtn');
  const chip = page.locator('#grammarList li').filter({ has: page.locator('mark', { hasText: 'ਜਾਂਦਾ ਹੈ' }) }).locator('.chip').first();
  await expect(chip).toHaveText('ਜਾਂਦਾ ਹਾਂ');
  await chip.click();
  await expect.poll(() => page.evaluate(() => __doc.text)).toBe('ਉਹ ਘਰ ਜਾਂਦਾ ਹੈ। ਮੈਂ ਘਰ ਜਾਂਦਾ ਹਾਂ।');
  await expect(page.locator('#grammarSum')).toContainText('No grammar problems found');
});

test('web page: gender agreement from Punjabi University noun genders, without false alarms on correct text', async ({ page, context }) => {
  await openWeb(page, context);
  await setText(page, T, 'ਮੇਰਾ ਭੈਣ ਆਈ। ਉਹ ਚੰਗਾ ਕੁੜੀ ਹੈ। ਕੁੜੀ ਘਰ ਜਾਂਦਾ ਹੈ। ਇਹ ਸਾਡਾ ਕਿਤਾਬ ਹੈ।');
  await page.click('#grammarBtn');
  const chip = (t) => page.locator('#grammarList li').filter({ has: page.locator('mark', { hasText: new RegExp('^' + t + '$') }) }).locator('.chip').first();
  await expect(chip('ਮੇਰਾ')).toHaveText('ਮੇਰੀ');
  await expect(chip('ਚੰਗਾ')).toHaveText('ਚੰਗੀ');
  await expect(chip('ਜਾਂਦਾ')).toHaveText('ਜਾਂਦੀ');
  await expect(chip('ਸਾਡਾ')).toHaveText('ਸਾਡੀ');
  await chip('ਮੇਰਾ').click();
  await expect(page.locator(T)).toHaveValue(/^ਮੇਰੀ ਭੈਣ ਆਈ।/);
  await setText(page, T, 'ਮੇਰੀ ਭੈਣ ਦੀ ਕਿਤਾਬ ਨਵੀਂ ਹੈ। ਸਰਕਾਰ ਦੀ ਨੀਤੀ ਚੰਗੀ ਹੈ। ਮੁੰਡੇ ਦਾ ਘਰ ਵੱਡਾ ਹੈ। ਕੁੜੀ ਸਕੂਲ ਜਾਂਦੀ ਹੈ। ਲੋਕਾਂ ਦੀ ਘਰ ਵਾਪਸੀ ਹੋਈ। ਗਾਂਧੀ ਦੀ ਜਨਮ ਅਤੇ ਕਰਮ ਭੂਮੀ। ਪਹਿਲੀ ਸਤੰਬਰ ਨੂੰ ਆਓ।');
  await expect(page.locator('#grammarSum')).toHaveText('No grammar problems found ✓');
});
