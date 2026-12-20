// The Word panel (taskpane.html), inside a pretend Word document.
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, fakeOffice, offline } from './helpers.js';

const doc = (page) => page.evaluate(() => __doc.text);
async function listen(page) {
  await page.click('#mic');
  await expect(page.locator('#status')).toContainText('Listening');   // the panel asks for the mic first
}

async function openPanel(page, context, opts) {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page, fakeOffice(opts));
  await page.goto('taskpane.html');
  await expect(page.locator('#mic')).toBeEnabled();
}

test.describe('Word in the browser', () => {
  test.beforeEach(async ({ page, context }) => openPanel(page, context, { platform: 'OfficeOnline' }));

  test('dictation types into the document with spoken punctuation', async ({ page }) => {
    await page.click('#mic');
    await expect(page.locator('#status')).toContainText('Listening');
    await page.evaluate(() => { __hear('ਸਤਿ'); });
    await expect(page.locator('#hearing')).toHaveText('ਸਤਿ');
    await page.evaluate(() => { __say('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ ਡੰਡੀ'); __say('ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ'); });
    await expect.poll(() => doc(page)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ। ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?');
    expect(await page.evaluate(() => __doc.fonts[0])).toBe('Raavi');   // a font Word has
    await page.click('#mic');
    await expect(page.locator('#status')).toHaveText('Ready');
  });

  test('undo last phrase and punctuation buttons', async ({ page }) => {
    await listen(page);
    await page.evaluate(() => { __say('ਪਹਿਲੀ ਗੱਲ'); __say('ਗਲਤ ਸੁਣਿਆ'); });
    await expect.poll(() => doc(page)).toBe('ਪਹਿਲੀ ਗੱਲ ਗਲਤ ਸੁਣਿਆ');
    await page.click('#mic');
    await page.click('#undoBtn');
    await expect.poll(() => doc(page)).toBe('ਪਹਿਲੀ ਗੱਲ');
    await page.click('#marks button:nth-child(1)');
    await expect.poll(() => doc(page)).toBe('ਪਹਿਲੀ ਗੱਲ।');
  });

  test('draft mode: speak, edit, then insert', async ({ page }) => {
    await page.click('#modeDraft');
    await listen(page);
    await page.evaluate(() => __say('ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ ਹੈ ਡੰਡੀ'));
    await expect(page.locator('#draft')).toHaveValue('ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ ਹੈ।');
    await page.click('#mic');
    expect(await doc(page)).toBe('');                                  // nothing in Word yet
    await page.click('#insertBtn');
    await expect.poll(() => doc(page)).toBe('ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ ਹੈ।');
    await expect(page.locator('#draft')).toHaveValue('');
  });

  test('spelling check uses Mahan Kosh + modern words and fixes the document', async ({ page }) => {
    await expect(page.locator('#vocabStat')).toContainText('76,237 Mahan Kosh + ');
    await expect(page.locator('#vocabStat')).toContainText('modern words');
    await page.evaluate(() => { __doc.text = 'ਮੈਂ ਸੁਣਿਆ ਉਹ ਘਰ ਗਿਆ। ਮੋਸਮ ਠੰਡਾ ਸੀ, ਮੋਸਮ ਵਧੀਆ'; });
    await page.click('#checkBtn');
    await expect(page.locator('#unknownList .w')).toHaveText(['ਮੋਸਮ']);   // ਗਿਆ, ਸੁਣਿਆ not flagged
    await page.locator('#unknownList .chip', { hasText: 'ਮੌਸਮ' }).first().click();
    await expect.poll(() => doc(page)).toBe('ਮੈਂ ਸੁਣਿਆ ਉਹ ਘਰ ਗਿਆ। ਮੌਸਮ ਠੰਡਾ ਸੀ, ਮੌਸਮ ਵਧੀਆ');
  });

  test('auto-fix while speaking', async ({ page }) => {
    await page.click('#settings summary');
    await page.check('#autofix');
    await expect(page.locator('#vocabStat')).toContainText('modern words');
    await listen(page);
    await page.evaluate(() => __say('ਅੱਜ ਮੋਸਮ ਠੰਡਾ'));
    await expect.poll(() => doc(page)).toBe('ਅੱਜ ਮੌਸਮ ਠੰਡਾ');
  });

  test('blocked microphone offers the listening window', async ({ page, context }) => {
    await context.clearPermissions();
    await page.addInitScript(() => { navigator.mediaDevices.getUserMedia = async () => { const e = new Error('blocked'); e.name = 'NotAllowedError'; throw e; }; });
    await page.reload();
    await expect(page.locator('#mic')).toBeEnabled();
    await page.click('#mic');
    await expect(page.locator('#winBtn')).toBeVisible();
    await page.click('#winBtn');
    expect(await page.evaluate(() => window.__dialogUrl)).toMatch(/listen\.html\?codes=pa-Guru-IN%2Cpa-IN/);
  });

  test('shows its version', async ({ page }) => {
    const v = await page.evaluate(() => document.documentElement.dataset.boloVersion);
    await expect(page.locator('#verNote')).toHaveText('Bolo panel v' + v.split('+')[0]);
  });
});

test.describe('Word app on Windows', () => {
  test('pressing the mic opens Bolo in the browser instead of failing', async ({ page, context }) => {
    await openPanel(page, context, { platform: 'PC' });
    await page.route(/ntfy\.sh/, (r) => r.fulfill({ status: 200, body: '', headers: { 'Access-Control-Allow-Origin': '*' } }));
    await page.click('#mic');
    await expect.poll(() => page.evaluate(() => window.__opened || ''), { timeout: 15_000 }).toMatch(/listen\.html#room=bolo-[0-9a-f]+&k=/);
    await expect(page.locator('#status')).toContainText('Opening Bolo in your browser');
  });
});
