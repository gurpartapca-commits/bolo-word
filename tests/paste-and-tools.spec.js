// Pasting Punjabi that comes out wrong (old fonts, PDF letter order) and the Punjabi University tools.
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, fakeOffice, offline } from './helpers.js';

// Fire a real paste event with the given clipboard contents into an element.
const paste = (page, sel, plain, html) => page.evaluate(([s, p, h]) => {
  const el = document.querySelector(s); el.focus();
  const dt = new DataTransfer(); dt.setData('text/plain', p); if (h) dt.setData('text/html', h);
  const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
  el.dispatchEvent(ev);
  return ev.defaultPrevented;   // true when Bolo took over the paste
}, [sel, plain, html]);

async function openWeb(page) {
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
}

test('web page: text typed in an old Punjabi font is converted on paste, with Undo', async ({ page }) => {
  await openWeb(page);
  await paste(page, '#transcript', 'pMjwbI bolI', '<span style="font-family:AnmolLipi">pMjwbI bolI</span>');
  await expect(page.locator('#transcript')).toHaveValue('ਪੰਜਾਬੀ ਬੋਲੀ');
  await expect(page.locator('#toastText')).toContainText('old Punjabi font');
  await page.click('#toastAction');
  await expect(page.locator('#transcript')).toHaveValue('pMjwbI bolI');
});

test('web page: old-font text is recognised without a font name, English is left alone', async ({ page }) => {
  await openWeb(page);
  await paste(page, '#transcript', 'myrw nwm gurpRqwp hY');
  await expect(page.locator('#transcript')).toHaveValue('ਮੇਰਾ ਨਾਮ ਗੁਰਪ੍ਰਤਾਪ ਹੈ');
  // English is left to the browser to paste as it is.
  expect(await paste(page, '#transcript', 'This is my phone number')).toBe(false);
});

test('web page: ਿ placed before its letter (copied from a PDF) is put right', async ({ page }) => {
  await openWeb(page);
  await paste(page, '#transcript', 'ਿਕਸਾਨ ਨੇ ਿਕਹਾ');
  await expect(page.locator('#transcript')).toHaveValue('ਕਿਸਾਨ ਨੇ ਕਿਹਾ');
  await expect(page.locator('#toastText')).toContainText('out of order');
  // Correct Gurmukhi pastes unchanged.
  expect(await paste(page, '#transcript', 'ਕਿਸਾਨ ਨੇ ਕਿਹਾ')).toBe(false);
});

test('Word panel: old-font text pasted into the draft is converted', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
  await page.goto('taskpane.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await page.click('#modeDraft');
  await paste(page, '#draft', 'pMjwbI bolI', '<span style="font-family:GurbaniAkhar">pMjwbI bolI</span>');
  await expect(page.locator('#draft')).toHaveValue('ਪੰਜਾਬੀ ਬੋਲੀ');
});

test('web page: Punjabi University tools copy the text and open the tool', async ({ page }) => {
  await openWeb(page);
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { __opened.push(u); return null; }; });
  await page.fill('#transcript', 'ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ ਹੈ।');
  await page.click('#puBtn');
  await page.click('[data-pu="https://sangam.learnpunjabi.org/"]');
  expect(await page.evaluate(() => __opened)).toEqual(['https://sangam.learnpunjabi.org/']);
  expect(await page.evaluate(() => __copied)).toBe('ਅੱਜ ਮੌਸਮ ਸੋਹਣਾ ਹੈ।');
  await page.click('[data-pu-word]');
  expect(await page.evaluate(() => __copied)).toBe('ਅੱਜ');   // the dictionary gets one word
});
