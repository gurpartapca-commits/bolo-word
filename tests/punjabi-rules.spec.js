// Gurmukhi spelling rules (gurmukhi-rules.js), backup/restore, and the offline copy.
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, fakeOffice, offline, setText } from './helpers.js';

// ਜ਼ਮੀਨ ਸ਼ਰੀਰ typed with one-character ਜ਼ / ਸ਼ (the Mahan Kosh stores them as letter + dot).
const ONE_CHAR = '\u0A5B\u0A2E\u0A40\u0A28 \u0A36\u0A30\u0A40\u0A30';
const TEXT = `${ONE_CHAR} ਥੋਡਾ ਬਾਹਲਾ ਸੀਗਾ ਮੈੰ ਮੁਂਡਾ phone time`;
const nfc = (a) => a.map((s) => s.normalize('NFC'));

async function check(page, where) {
  if (where === 'web page') {
    await offline(page);
    await page.goto('index.html');
    await expect(page.locator('#vocabStat')).toContainText('76,237');
    await setText(page, '#transcript', TEXT);
    await page.click('#checkBtn');
    return '.chip:not(.add):not(.skip)';
  }
  await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
  await page.goto('taskpane.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await page.evaluate((t) => { __doc.text = t; }, TEXT);
  await page.click('#checkBtn');
  return '.chip:not(.small)';
}

for (const where of ['web page', 'Word panel']) {
  test(`${where}: both ways of typing ਸ਼ ਜ਼ are accepted, spoken forms are accepted, tippi/bindi and English words get suggestions`, async ({ page }) => {
    const chips = await check(page, where);
    // ਜ਼ਮੀਨ ਸ਼ਰੀਰ (one-character form) and ਥੋਡਾ ਬਾਹਲਾ ਸੀਗਾ are not flagged.
    await expect(page.locator('#unknownList .w')).toHaveText(['ਮੈੰ', 'ਮੁਂਡਾ', 'phone', 'time']);
    const row = (w) => page.locator('#unknownList li').filter({ has: page.locator('.w', { hasText: new RegExp('^' + w + '$') }) });
    expect((await row('ਮੈੰ').locator(chips).allTextContents())[0]).toBe('ਮੈਂ');
    expect((await row('ਮੁਂਡਾ').locator(chips).allTextContents())[0]).toBe('ਮੁੰਡਾ');
    expect(await row('phone').locator(chips).allTextContents()).toEqual(nfc(['ਫ਼ੋਨ']));
    expect(await row('time').locator(chips).allTextContents()).toEqual(nfc(['ਟਾਈਮ', 'ਸਮਾਂ']));
  });
}

test('dictated text is stored in one standard form, and My words match either form', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await setText(page, '#transcript', '');
  await page.click('#mic');
  await page.evaluate((t) => __say(t), ONE_CHAR);
  await expect(page.locator('#transcript')).toHaveValue(/ਮੀਨ/);
  const v = await page.locator('#transcript').inputValue();
  expect(v).toBe(v.normalize('NFC'));
  expect(v).not.toMatch(/[\u0A36\u0A5B]/);
});

test('web page: Back up everything, then Restore merges words and History back', async ({ page }) => {
  await offline(page);
  await page.goto('index.html');
  await page.evaluate(() => {
    localStorage.setItem('bolo.myWords.pa', JSON.stringify(['ਹਰਪ੍ਰੀਤ', 'ਬਰੈਂਪਟਨ']));
    localStorage.setItem('bolo.history', JSON.stringify([{ id: 'hx1', t: 1700000000000, text: 'ਪੁਰਾਣੀ ਲਿਖਤ', lang: 'pa' }]));
  });
  await page.reload();
  await page.click('#myWordsBtn');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#backupBtn')]);
  expect(dl.suggestedFilename()).toMatch(/^bolo-backup-\d{4}-\d\d-\d\d\.json$/);
  const file = await dl.path();

  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('bolo.myWords.pa', JSON.stringify(['ਟੋਰਾਂਟੋ'])); });
  await page.reload();
  await page.click('#myWordsBtn');
  await page.setInputFiles('#restoreFile', file);
  await expect(page.locator('.toast').last()).toContainText('Restored: 2 new words, 1 History entry');
  const words = await page.evaluate(() => JSON.parse(localStorage.getItem('bolo.myWords.pa')));
  expect(words.sort()).toEqual(['ਹਰਪ੍ਰੀਤ', 'ਟੋਰਾਂਟੋ', 'ਬਰੈਂਪਟਨ'].sort());
  const hist = await page.evaluate(() => JSON.parse(localStorage.getItem('bolo.history')));
  expect(hist.map((h) => h.id)).toContain('hx1');

  await page.setInputFiles('#restoreFile', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"hello":1}') });
  await expect(page.locator('.toast').last()).toContainText('isn’t a Bolo backup file');
});

test.describe('offline copy', () => {
  test.use({ serviceWorkers: 'allow' });
  test('web page and dictionary open without internet once visited', async ({ page, context }) => {
    await offline(page);
    await page.goto('index.html');
    await expect(page.locator('#vocabStat')).toContainText('76,237');
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.reload();                                   // now the page is controlled by the offline helper
    await expect(page.locator('#vocabStat')).toContainText('76,237');
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('#vocabStat')).toContainText("Based on Bhai Kahan Singh Nabha's Mahan Kosh (76,237 words)");
    await context.setOffline(false);
  });
});

for (const where of ['web page', 'Word panel']) {
  test(`${where}: words from Batalvi's poetry and Heer Waris Shah are accepted; English-word spellings are accepted`, async ({ page }) => {
    const words = 'ਬਿਰਹੋਂ ਨੈਣਾਂ ਪੀੜਾਂ ਹੰਝੂਆਂ ਸੱਜਣਾ ਹਵਾਵਾਂ ਸਿਆਲਾਂ ਜੱਟੜੀ ਬੁਝਾਰਤਾਂ ਵਿਦਿਆਰਥੀ ਮੀਟਿੰਗ ਮੁਂਡਾ';
    if (where === 'web page') {
      await offline(page);
      await page.goto('index.html');
      await expect(page.locator('#vocabStat')).toContainText('Gurbani words');
      await setText(page, '#transcript', words);
    } else {
      await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
      await page.goto('taskpane.html');
      await expect(page.locator('#vocabStat')).toContainText('Gurbani words');
      await page.evaluate((t) => { __doc.text = t; }, words);
    }
    await page.click('#checkBtn');
    await expect(page.locator('#unknownList .w')).toHaveText(['ਮੁਂਡਾ']);     // only the real slip is flagged
  });
}

for (const where of ['web page', 'Word panel']) {
  test(`${where}: Gurbani, Vaaran Bhai Gurdas, Ardaas and classical poets' words (incl. Bulleh Shah, Chatrik, Puran Singh, Bhai Vir Singh) are accepted; ਕਿਉ is still flagged`, async ({ page }) => {
    const words = 'ਹੋਇ ਰਹਾਉ ਕੇਤੜਿਆਂ ਗੁਰਦੁਆਰਿਆਂ ਪਛਤਾਂਵਦਾ ਉਏ ਉਸਰਨ ਉੱਚਿਆ ਉਛਾਲੇ ਕਿਉ';
    if (where === 'web page') {
      await offline(page);
      await page.goto('index.html');
      await expect(page.locator('#vocabStat')).toContainText('Gurbani words');
      await setText(page, '#transcript', words);
    } else {
      await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
      await page.goto('taskpane.html');
      await expect(page.locator('#vocabStat')).toContainText('Gurbani words');
      await page.evaluate((t) => { __doc.text = t; }, words);
    }
    await page.click('#checkBtn');
    await expect(page.locator('#unknownList .w')).toHaveText(['ਕਿਉ']);
  });
}

test('web page: a dropped tone letter is put back while dictating (ਹੰਜੂਆਂ → ਹੰਝੂਆਂ), and can be switched off', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await expect(page.locator('#tonefix')).toBeChecked();
  await setText(page, '#transcript', '');
  await page.click('#mic');
  await page.evaluate(() => __say('ਹੰਜੂਆਂ ਦਾ ਦਰਮ'));
  await expect(page.locator('#transcript')).toHaveValue(/ਹੰਝੂਆਂ ਦਾ ਧਰਮ/);
  await page.click('#mic');

  await page.locator('#tonefix').uncheck({ force: true });
  await setText(page, '#transcript', '');
  await page.click('#mic');
  await page.evaluate(() => __say('ਹੰਜੂਆਂ'));
  await expect(page.locator('#transcript')).toHaveValue(/ਹੰਜੂਆਂ/);
});

test('Word panel: the spelling check offers the tone-letter spelling first', async ({ page }) => {
  await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
  await page.goto('taskpane.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await page.evaluate(() => { __doc.text = 'ਹੰਜੂਆਂ'; });
  await page.click('#checkBtn');
  await expect(page.locator('#unknownList .w')).toHaveText(['ਹੰਜੂਆਂ']);
  expect((await page.locator('#unknownList li .chip:not(.small)').allTextContents())[0]).toBe('ਹੰਝੂਆਂ');
});

test('web page: the new Gurmukhi fonts are offered, load when chosen, and link to a download for Word', async ({ page }) => {
  await offline(page);
  await page.goto('index.html');
  const opts = await page.locator('#font option').allTextContents();
  for (const f of ['Hind Jalandhar', 'Google Sans', 'Sant Lipi', 'Braah One', 'BhuTuka Expanded One', 'Langar', 'Dasa', 'Baloo Paaji 2'])
    expect(opts).toContain(f);
  await expect(page.locator('#font optgroup[label="Fun and display"] option')).toHaveCount(5);
  // A font served from this site loads for real and offers its .ttf to install.
  await page.selectOption('#font', 'Dasa');
  await expect(page.locator('#fontGet')).toHaveAttribute('href', 'assets/fonts/Dasa-Regular.ttf');
  await expect.poll(() => page.evaluate(async () => { await document.fonts.load('20px "Dasa"', 'ਪੰਜਾਬੀ'); return document.fonts.check('20px "Dasa"', 'ਪੰਜਾਬੀ'); })).toBe(true);
  for (const f of ['assets/fonts/SantLipi-VF.woff2', 'assets/fonts/SantLipi-VF.ttf', 'assets/fonts/Dasa-Regular.woff2', 'assets/fonts/LICENSE-Dasa.md', 'assets/fonts/LICENSE-SantLipi.txt'])
    expect((await page.request.get(f)).ok()).toBe(true);
  // A Google font links to its Google Fonts page.
  await page.selectOption('#font', 'Braah One');
  await expect(page.locator('#fontGet')).toHaveAttribute('href', 'https://fonts.google.com/specimen/Braah+One');
  // Built-in Windows fonts need no download.
  await page.selectOption('#font', 'Raavi');
  await expect(page.locator('#fontGet')).toBeHidden();
});

test('grammar rules: a lost ਹ, ੍ਹ or ੱ is put back while dictating (ਕੈਣਾ → ਕਹਿਣਾ, ਰੈਂਦਾ → ਰਹਿੰਦਾ, ਮਜ → ਮੱਝ)', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(FAKE_SPEECH);
  await offline(page);
  await page.goto('index.html');
  await expect(page.locator('#vocabStat')).toContainText('76,237');
  await setText(page, '#transcript', '');
  await page.click('#mic');
  await page.evaluate(() => __say('ਕੈਣਾ ਰੈਂਦਾ ਮਜ ਵੌਟੀ'));
  await expect(page.locator('#transcript')).toHaveValue(/ਕਹਿਣਾ ਰਹਿੰਦਾ ਮੱਝ ਵਹੁਟੀ/);
});

for (const where of ['web page', 'Word panel']) {
  test(`${where}: regular word forms of known words are accepted (grammar 5.4–5.16), slips still are not`, async ({ page }) => {
    const words = 'ਸਮਝਾਂਗੇ ਸੰਭਾਲਦੀਆਂ ਪੁੱਛਾਂਗੀਆਂ ਲਿਖਾਂਗੀਆਂ ਜਾਦੀ';
    if (where === 'web page') {
      await offline(page);
      await page.goto('index.html');
      await expect(page.locator('#vocabStat')).toContainText('76,237');
      await setText(page, '#transcript', words);
    } else {
      await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
      await page.goto('taskpane.html');
      await expect(page.locator('#vocabStat')).toContainText('76,237');
      await page.evaluate((t) => { __doc.text = t; }, words);
    }
    await page.click('#checkBtn');
    await expect(page.locator('#unknownList .w')).toHaveText(['ਜਾਦੀ']);
    const chips = where === 'web page' ? '.chip:not(.add):not(.skip)' : '.chip:not(.small)';
    expect((await page.locator('#unknownList li').first().locator(chips).allTextContents())[0]).toBe('ਜਾਂਦੀ');
  });
}

// Word endings from Punjabi University, Patiala's morphological generator: real forms are accepted, speech slips still flagged.
const FORMS = 'ਲਿਖਦੀਆਂ ਸੁਣਨਗੇ ਬਣਦਿਆਂ ਖਾਈਦਾ ਆਏਗਾ ਕਰਵਾਉਣਾ ਲਿਖਵਾਉਂਦਾ ਕਹਿੰਦੋਂ ਛੋਟਿਆਂ ਕੁਰਸੀਓਂ ਆਲੂਆਂ ਉੱਠਦਿਆਂ ਕਮਾਏਗਾ ਕਰਨਗੀਆਂ ਭਰਾਉਂਦਾ ਵਿਸਾਰਨਗੇ ਜਗਣਗੇ ਝੂਲਦੀਆਂ';
const SLIPS = ['ਕਰਣਗੇ', 'ਹੰਜੂਆਂ', 'ਸਮਜਦਾ', 'ਕਟਦੋਂ', 'ਕਰਦਿਓਂ', 'ਉਡੀਕਨਗੇ', 'ਸੀਖਾਉਂਦਾ'];
for (const where of ['web page', 'Word panel']) {
  test(`${where}: every regular word form is accepted, slips are still flagged`, async ({ page }) => {
    if (where === 'web page') {
      await offline(page);
      await page.goto('index.html');
      await expect(page.locator('#vocabStat')).toContainText('76,237');
      await setText(page, '#transcript', FORMS + ' ' + SLIPS.join(' '));
    } else {
      await offline(page, fakeOffice({ platform: 'OfficeOnline' }));
      await page.goto('taskpane.html');
      await expect(page.locator('#vocabStat')).toContainText('76,237');
      await page.evaluate((t) => { __doc.text = t; }, FORMS + ' ' + SLIPS.join(' '));
    }
    await page.click('#checkBtn');
    await expect(page.locator('#unknownList .w')).toHaveText(SLIPS);
  });
}
