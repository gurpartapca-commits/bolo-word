// Checks on what gets published: the Word add-in manifest and the files it points at.
import { test, expect } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';

const SITE = 'https://gurpartapca-commits.github.io/bolo-word/';

test('manifest.xml is valid XML and every address in it is a published file', async ({ page }) => {
  const xml = readFileSync('manifest.xml', 'utf8');
  await page.setContent('<html></html>');
  const result = await page.evaluate((x) => {
    const d = new DOMParser().parseFromString(x, 'application/xml');
    const err = d.querySelector('parsererror');
    return { error: err && err.textContent, id: d.querySelector('Id')?.textContent, root: d.documentElement.localName };
  }, xml);
  expect(result.error).toBeNull();
  expect(result.root).toBe('OfficeApp');
  expect(result.id).toMatch(/^[0-9a-f-]{36}$/);

  const urls = [...new Set([...xml.matchAll(/DefaultValue="(https:[^"]+)"/g)].map((m) => m[1]))];
  expect(urls.length).toBeGreaterThan(5);
  for (const u of urls) {
    if (u === 'https://gurpartapca-commits.github.io') continue;          // the AppDomain
    expect(u.startsWith(SITE), u).toBe(true);
    const file = u.slice(SITE.length).split('?')[0];
    expect(existsSync('_site/' + file), `${file} is published`).toBe(true);
  }
});

test('the published site has every page the add-in and web page need', async ({ request }) => {
  for (const f of ['index.html', 'taskpane.html', 'listen.html', 'commands.html', 'bridge.js',
                   'mahan-kosh-words.js', 'punjabi-common-words.js', 'manifest.xml', 'assets/icon-32.png']) {
    const r = await request.get(f);
    expect(r.ok(), f).toBe(true);
  }
  for (const f of ['package.json', 'tests/web.spec.js', '.github/workflows/publish.yml']) {
    expect((await request.get(f)).status(), `${f} is not published`).toBe(404);
  }
});
