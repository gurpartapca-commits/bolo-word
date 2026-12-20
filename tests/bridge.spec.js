// Word app on Windows: the panel links to a Bolo tab in the browser, which listens and sends the words back.
// Two real pages make a real peer-to-peer link; only the ntfy.sh relay is replaced by a stand-in.
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, fakeOffice, offline } from './helpers.js';

test('the browser tab listens and the words land in the Word document', async ({ context }) => {
  const relay = new Map();
  const seen = [];
  await context.route(/ntfy\.sh/, async (route) => {
    const req = route.request();
    const topic = new URL(req.url()).pathname.slice(1).split('/')[0];
    const cors = { 'Access-Control-Allow-Origin': '*' };
    if (req.method() === 'POST') {
      relay.set(topic, [...(relay.get(topic) || []), req.postData()]); seen.push(req.postData());
      return route.fulfill({ status: 200, body: '{}', headers: cors });
    }
    const body = (relay.get(topic) || []).map((m) => JSON.stringify({ event: 'message', message: m })).join('\n');
    return route.fulfill({ status: 200, body, headers: cors });
  });

  const panel = await context.newPage();
  await offline(panel, fakeOffice({ platform: 'PC' }));
  await panel.goto('taskpane.html');
  await expect(panel.locator('#mic')).toBeEnabled();
  await panel.click('#mic');
  const url = await expect.poll(() => panel.evaluate(() => window.__opened || ''), { timeout: 15_000 }).toMatch(/listen\.html#room=/)
    .then(() => panel.evaluate(() => window.__opened));

  const tab = await context.newPage();
  await tab.addInitScript(FAKE_SPEECH);
  await offline(tab);
  await tab.goto(url);
  await expect(panel.locator('#status')).toContainText('Listening', { timeout: 30_000 });
  expect(tab.url()).not.toContain('room=');                               // the secret leaves the address bar

  await tab.evaluate(() => __hear('ਸਤਿ ਸ੍ਰੀ'));
  await expect(panel.locator('#hearing')).toHaveText('ਸਤਿ ਸ੍ਰੀ');
  await tab.evaluate(() => { __say('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ ਡੰਡੀ'); __say('ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ'); });
  await expect.poll(() => panel.evaluate(() => __doc.text)).toBe('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ। ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?');

  // stop and start again from Word, without opening another tab
  await panel.click('#mic');
  await expect(panel.locator('#status')).toHaveText('Ready');
  await panel.evaluate(() => { window.__opened = null; });
  await panel.click('#mic');
  await expect(panel.locator('#status')).toContainText('Listening');
  expect(await panel.evaluate(() => window.__opened)).toBeNull();
  await tab.evaluate(() => __say('ਫਿਰ ਮਿਲਾਂਗੇ'));
  await expect.poll(() => panel.evaluate(() => __doc.text)).toContain('ਫਿਰ ਮਿਲਾਂਗੇ');

  // the relay only ever saw two encrypted handshake messages
  expect(seen).toHaveLength(2);
  for (const m of seen) { expect(m).not.toContain('sdp'); expect(m).not.toContain('candidate'); }
});
