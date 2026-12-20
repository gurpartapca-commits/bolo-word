// Shared test doubles: a scripted speech recogniser, a pretend Word document, and a pretend relay.
// Tests never use real microphones, Google/Microsoft speech services, Word or ntfy.sh.

// ---- speech recognition you can script from the test: __say('...'), __hear('...'), __drop() ----
export const FAKE_SPEECH = `
  window.__starts = []; window.__copied = null;
  class FakeSR {
    start() { window.__rec = this; __starts.push(this.lang);
      setTimeout(() => this.onstart && this.onstart(), 5);
      if (window.__autoSay) setTimeout(() => { const r = [{ transcript: window.__autoSay }]; r.isFinal = true; this.onresult && this.onresult({ resultIndex: 0, results: [r] }); }, 300); }
    stop() { setTimeout(() => this.onend && this.onend(), 5); }
    abort() { setTimeout(() => this.onend && this.onend(), 5); }
  }
  window.webkitSpeechRecognition = window.SpeechRecognition = FakeSR;
  window.__say = (t, alts) => { const r = (alts || [t]).map((x) => ({ transcript: x })); r.isFinal = true; __rec.onresult({ resultIndex: 0, results: [r] }); };
  window.__hear = (t) => { const r = [{ transcript: t }]; r.isFinal = false; __rec.onresult({ resultIndex: 0, results: [r] }); };
  window.__drop = () => { __rec.onerror({ error: 'network' }); __rec.onend(); };
  window.__fail = (e) => { __rec.onerror({ error: e }); __rec.onend(); };
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } });
  window.print = () => { window.__printed = document.getElementById('printOut').textContent; };
`;

// ---- a pretend Office.js + Word document (text in __doc.text, cursor in __doc.cursor) ----
export function fakeOffice({ platform = 'OfficeOnline', micGranted = true } = {}) {
  return `
  window.__doc = { text: '', cursor: 0, fonts: [] };
  function mkRange(s, e) {
    const r = {
      _s: s, _e: e, font: {}, text: '',
      load() { r.text = __doc.text.slice(r._s, r._e); },
      paragraphs: {
        items: [], load() { r.paragraphs.items = [{}]; },
        getFirst() { const ps = __doc.text.lastIndexOf('\\n', r._s - 1) + 1; return { getRange() { return { expandTo(o) { return mkRange(ps, o._s); } }; } }; }
      },
      getRange(w) { return w === 'Start' ? mkRange(r._s, r._s) : mkRange(r._e, r._e); },
      insertText(t) {
        __doc.text = __doc.text.slice(0, r._s) + t + __doc.text.slice(r._e);
        const n = mkRange(r._s, r._s + t.length); __doc.cursor = r._s + t.length; __doc.last = n; return n;
      },
      search(w) { return search(w, r._s, r._e); },
      track() {}, untrack() {}, select() {}
    };
    return r;
  }
  function search(w, from, to) {
    const items = []; let i = from;
    const isL = (c) => !!c && /[\\u0A01-\\u0A75\\p{L}\\p{M}]/u.test(c);
    while ((i = __doc.text.indexOf(w, i)) >= 0 && i < to) {
      if (!isL(__doc.text[i - 1]) && !isL(__doc.text[i + w.length])) items.push(mkRange(i, i + w.length));
      i += w.length;
    }
    items.reverse(); // replace from the end so earlier positions stay valid
    return { items, load() {} };
  }
  const ctx = {
    document: {
      getSelection() { return mkRange(__doc.cursor, __doc.cursor); },
      body: { text: '', load() { this.text = __doc.text; }, search: (w) => search(w, 0, 1e9) }
    },
    sync: async () => { if (__doc.last && __doc.last.font.name) __doc.fonts.push(__doc.last.font.name); }
  };
  window.Word = { run: async (a, b) => (typeof a === 'function' ? a(ctx) : b(ctx)) };
  window.Office = {
    HostType: { Word: 'Word' }, PlatformType: { OfficeOnline: 'OfficeOnline', PC: 'PC' },
    DevicePermissionType: { microphone: 'microphone' },
    devicePermission: { requestPermissions: async () => { if (!${micGranted}) throw new Error('denied'); return false; } },
    AsyncResultStatus: { Succeeded: 'succeeded' },
    EventType: { DialogMessageReceived: 'dialogMessageReceived', DialogEventReceived: 'dialogEventReceived' },
    context: {
      platform: '${platform}', officeTheme: null,
      requirements: { isSetSupported: () => true },
      ui: { openBrowserWindow(u) { window.__opened = u; }, displayDialogAsync(u, o, cb) { window.__dialogUrl = u; } }
    },
    onReady(cb) { setTimeout(() => cb({ host: 'Word' }), 5); }
  };`;
}

// Route Office.js to a fake, and block outside fonts/CDNs so tests are fast and offline.
export async function offline(page, officeScript) {
  await page.route(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|stun:/, (r) => r.abort());
  await page.route(/appsforoffice\.microsoft\.com/, (r) =>
    r.fulfill({ contentType: 'application/javascript', body: officeScript || 'window.Office={onReady(cb){setTimeout(()=>cb({}),5)},context:{}};' }));
}

export const setText = (page, sel, v) => page.evaluate(([s, t]) => {
  const el = document.querySelector(s); el.value = t; el.dispatchEvent(new Event('input'));
}, [sel, v]);
