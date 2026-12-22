/* Bolo Punjabi — Gurmukhi spelling rules shared by the web page and the Word panel.
   Small and dependency-free. Nothing here changes text by itself except norm(),
   which only makes two identical-looking spellings the same. */
(function () {
  'use strict';

  // 1. One letter, two encodings.
  // ਸ਼ ਖ਼ ਗ਼ ਜ਼ ਫ਼ ਲ਼ can be typed as one character (U+0A36…) or as letter + dot (ਸ + ਼).
  // Unicode's standard form (NFC) is letter + dot, so both spellings become the same word.
  const PRECOMPOSED = /[\u0A33\u0A36\u0A59\u0A5A\u0A5B\u0A5E]/;
  function norm(s) {
    if (!s) return s;
    return PRECOMPOSED.test(s) || /\u0A3C/.test(s) ? s.normalize('NFC') : s;
  }

  // 2. Tippi (ੰ) or bindi (ਂ).
  // Bindi goes with the long vowels ਾ ੀ ੇ ੈ ੋ ੌ and with ਆ ਈ ਏ ਐ ਓ ਔ, and with ਉ ਊ (ਉਂਗਲ, ਆਉਂਦਾ).
  // Tippi goes with a bare letter (ਮੁਕਤਾ), with ਿ ੁ ੂ on a consonant, and with ਅ ਇ (ਅੰਬ, ਇੰਜ).
  const WANTS_BINDI = new Set(['ਾ', 'ੀ', 'ੇ', 'ੈ', 'ੋ', 'ੌ', 'ਆ', 'ਈ', 'ਏ', 'ਐ', 'ਓ', 'ਔ', 'ਉ', 'ਊ']);
  const WANTS_TIPPI = new Set(['ਿ', 'ੁ', 'ੂ', 'ਅ', 'ਇ', '਼']);
  const isConsonant = (c) => c >= 'ਕ' && c <= 'ਹ' || c >= '\u0A59' && c <= '\u0A5E' || c === 'ੜ' || c === 'ਲ਼' || c === 'ਸ਼';
  // Returns the word with tippi/bindi made to follow the rule, or null if it already does.
  function nasalFix(w) {
    const ch = [...norm(w)];
    let changed = false;
    for (let i = 1; i < ch.length; i++) {
      if (ch[i] !== 'ੰ' && ch[i] !== 'ਂ') continue;
      let p = ch[i - 1];
      if (p === 'ੱ' && i > 1) p = ch[i - 2];
      const want = WANTS_BINDI.has(p) ? 'ਂ' : WANTS_TIPPI.has(p) || isConsonant(p) ? 'ੰ' : null;
      if (want && want !== ch[i]) { ch[i] = want; changed = true; }
    }
    return changed ? ch.join('') : null;
  }

  // 2b. Tone letters. ਘ ਝ ਢ ਧ ਭ are spoken as a tone, not a breathy sound, so speech services often
  // write the plain letter instead (ਹੰਝੂਆਂ heard as ਹੰਜੂਆਂ). Each tone letter, and the plain letters it gets mistaken for.
  const TONE = { 'ਜ': 'ਝ', 'ਚ': 'ਝ', 'ਗ': 'ਘ', 'ਕ': 'ਘ', 'ਦ': 'ਧ', 'ਤ': 'ਧ', 'ਡ': 'ਢ', 'ਟ': 'ਢ', 'ਬ': 'ਭ', 'ਪ': 'ਭ' };
  // Every spelling with one plain letter swapped for its tone letter (the caller keeps only known words).
  function toneVariants(w) {
    const ch = [...norm(w)], out = [];
    ch.forEach((c, i) => { if (TONE[c] && ch[i + 1] !== '਼') out.push(ch.slice(0, i).concat(TONE[c], ch.slice(i + 1)).join('')); });
    return out;
  }

  // 3. English words the speech service types in English letters.
  // First the usual Gurmukhi spelling, then (where natural) a Punjabi word.
  const EN = {
    phone: ['ਫ਼ੋਨ'], mobile: ['ਮੋਬਾਈਲ'], time: ['ਟਾਈਮ', 'ਸਮਾਂ'], ok: ['ਓਕੇ', 'ਠੀਕ'], okay: ['ਓਕੇ', 'ਠੀਕ'],
    thanks: ['ਥੈਂਕਸ', 'ਧੰਨਵਾਦ'], thank: ['ਥੈਂਕ', 'ਧੰਨਵਾਦ'], sorry: ['ਸੌਰੀ', 'ਮਾਫ਼ ਕਰਨਾ'], please: ['ਪਲੀਜ਼', 'ਕਿਰਪਾ ਕਰਕੇ'],
    yes: ['ਯੈੱਸ', 'ਹਾਂ'], no: ['ਨੋ', 'ਨਹੀਂ'], hello: ['ਹੈਲੋ'], hi: ['ਹਾਏ'], bye: ['ਬਾਏ'],
    school: ['ਸਕੂਲ'], college: ['ਕਾਲਜ'], university: ['ਯੂਨੀਵਰਸਿਟੀ'], class: ['ਕਲਾਸ', 'ਜਮਾਤ'], teacher: ['ਟੀਚਰ', 'ਅਧਿਆਪਕ'],
    student: ['ਸਟੂਡੈਂਟ', 'ਵਿਦਿਆਰਥੀ'], book: ['ਬੁੱਕ', 'ਕਿਤਾਬ'], paper: ['ਪੇਪਰ'], pen: ['ਪੈੱਨ'], exam: ['ਐਗਜ਼ਾਮ', 'ਇਮਤਿਹਾਨ'],
    doctor: ['ਡਾਕਟਰ'], hospital: ['ਹਸਪਤਾਲ'], medicine: ['ਮੈਡੀਸਨ', 'ਦਵਾਈ'], office: ['ਦਫ਼ਤਰ', 'ਆਫ਼ਿਸ'], job: ['ਜੌਬ', 'ਨੌਕਰੀ'],
    work: ['ਵਰਕ', 'ਕੰਮ'], meeting: ['ਮੀਟਿੰਗ'], computer: ['ਕੰਪਿਊਟਰ'], laptop: ['ਲੈਪਟਾਪ'], internet: ['ਇੰਟਰਨੈੱਟ'],
    email: ['ਈਮੇਲ'], message: ['ਮੈਸੇਜ', 'ਸੁਨੇਹਾ'], video: ['ਵੀਡੀਓ'], photo: ['ਫ਼ੋਟੋ'], app: ['ਐਪ'],
    car: ['ਕਾਰ'], bus: ['ਬੱਸ'], train: ['ਟ੍ਰੇਨ', 'ਰੇਲ'], truck: ['ਟਰੱਕ'], ticket: ['ਟਿਕਟ'], road: ['ਰੋਡ', 'ਸੜਕ'],
    station: ['ਸਟੇਸ਼ਨ'], airport: ['ਏਅਰਪੋਰਟ', 'ਹਵਾਈ ਅੱਡਾ'], market: ['ਮਾਰਕੀਟ', 'ਬਾਜ਼ਾਰ'], shop: ['ਸ਼ਾਪ', 'ਦੁਕਾਨ'],
    bank: ['ਬੈਂਕ'], money: ['ਮਨੀ', 'ਪੈਸੇ'], card: ['ਕਾਰਡ'], police: ['ਪੁਲਿਸ'], court: ['ਕੋਰਟ', 'ਅਦਾਲਤ'], government: ['ਗੌਰਮਿੰਟ', 'ਸਰਕਾਰ'],
    family: ['ਫ਼ੈਮਿਲੀ', 'ਪਰਿਵਾਰ'], friend: ['ਫ਼ਰੈਂਡ', 'ਦੋਸਤ'], friends: ['ਫ਼ਰੈਂਡਜ਼', 'ਦੋਸਤ'], party: ['ਪਾਰਟੀ'], birthday: ['ਬਰਥਡੇ', 'ਜਨਮ ਦਿਨ'],
    good: ['ਗੁੱਡ', 'ਵਧੀਆ'], very: ['ਵੈਰੀ', 'ਬਹੁਤ'], nice: ['ਨਾਈਸ', 'ਸੋਹਣਾ'], problem: ['ਪ੍ਰੌਬਲਮ', 'ਮੁਸ਼ਕਲ'], tension: ['ਟੈਨਸ਼ਨ', 'ਫ਼ਿਕਰ'],
    news: ['ਨਿਊਜ਼', 'ਖ਼ਬਰਾਂ'], game: ['ਗੇਮ'], match: ['ਮੈਚ'], team: ['ਟੀਮ'], room: ['ਰੂਮ', 'ਕਮਰਾ'], house: ['ਹਾਊਸ', 'ਘਰ'],
    home: ['ਹੋਮ', 'ਘਰ'], light: ['ਲਾਈਟ', 'ਬੱਤੀ'], water: ['ਵਾਟਰ', 'ਪਾਣੀ'], tea: ['ਟੀ', 'ਚਾਹ'], coffee: ['ਕੌਫ਼ੀ'],
    weekend: ['ਵੀਕਐਂਡ'], week: ['ਵੀਕ', 'ਹਫ਼ਤਾ'], minute: ['ਮਿੰਟ'], minutes: ['ਮਿੰਟ'], second: ['ਸੈਕਿੰਡ'], hour: ['ਘੰਟਾ'],
    report: ['ਰਿਪੋਰਟ'], form: ['ਫ਼ਾਰਮ'], file: ['ਫ਼ਾਈਲ'], number: ['ਨੰਬਰ'], address: ['ਐਡਰੈੱਸ', 'ਪਤਾ'], plan: ['ਪਲਾਨ', 'ਯੋਜਨਾ'],
    idea: ['ਆਈਡੀਆ', 'ਵਿਚਾਰ'], help: ['ਹੈਲਪ', 'ਮਦਦ'], free: ['ਫ਼ਰੀ'], busy: ['ਬਿਜ਼ੀ'], ready: ['ਰੈਡੀ', 'ਤਿਆਰ'], sure: ['ਸ਼ਿਓਰ', 'ਪੱਕਾ'],
    actually: ['ਐਕਚੁਅਲੀ', 'ਅਸਲ ਵਿੱਚ'], basically: ['ਬੇਸਿਕਲੀ'], really: ['ਰੀਅਲੀ', 'ਸੱਚੀਂ'], already: ['ਆਲਰੈਡੀ', 'ਪਹਿਲਾਂ ਹੀ'],
    village: ['ਵਿਲੇਜ', 'ਪਿੰਡ'], city: ['ਸਿਟੀ', 'ਸ਼ਹਿਰ'], farm: ['ਫ਼ਾਰਮ', 'ਖੇਤ'], tractor: ['ਟਰੈਕਟਰ'], canada: ['ਕੈਨੇਡਾ'],
    america: ['ਅਮਰੀਕਾ'], england: ['ਇੰਗਲੈਂਡ'], india: ['ਇੰਡੀਆ', 'ਭਾਰਤ'], punjab: ['ਪੰਜਾਬ'], punjabi: ['ਪੰਜਾਬੀ'], english: ['ਇੰਗਲਿਸ਼', 'ਅੰਗਰੇਜ਼ੀ'],
    visa: ['ਵੀਜ਼ਾ'], passport: ['ਪਾਸਪੋਰਟ'], online: ['ਔਨਲਾਈਨ'], whatsapp: ['ਵਟਸਐਪ'], facebook: ['ਫ਼ੇਸਬੁੱਕ'], youtube: ['ਯੂਟਿਊਬ'],
    google: ['ਗੂਗਲ'], microsoft: ['ਮਾਈਕ੍ਰੋਸਾਫ਼ਟ'], word: ['ਵਰਡ'], document: ['ਡਾਕੂਮੈਂਟ'], gurdwara: ['ਗੁਰਦੁਆਰਾ'],
  };
  const isLatin = (w) => /^[A-Za-z][A-Za-z']*$/.test(w);
  function english(w) {
    const k = String(w).toLowerCase().replace(/'s$/, '');
    return (EN[k] || []).map(norm);
  }

  // 4. Spoken and regional forms that are correct Punjabi but rarely in dictionaries.
  // Majhi, Doabi, Malwai and Puadhi everyday words (verbs, pronouns, kinship, small words).
  const DIALECT = (
    'ਆ ਆਂ ਸੀਗਾ ਸੀਗੀ ਸੀਗੇ ਸਾਂ ਹੈਗਾ ਹੈਗੀ ਹੈਗੇ ਹੈਗੀਆਂ ਹੈਨ ਹੈਂ ਜੇ ਨੇ ਈ ਓ ' +
    'ਨੀ ਨੀਂ ਨ੍ਹੀਂ ਨਈਂ ਨਾ ਨਾਂਹ ਆਹੋ ਹਾਂਜੀ ਹਾਂਜੀ ਜੀ ' +
    'ਥੋਡਾ ਥੋਡੀ ਥੋਡੇ ਥੋਨੂੰ ਤੁਆਡਾ ਤੁਆਡੀ ਤੁਆਡੇ ਤੁਸਾਂ ਅਸਾਂ ਆਪਾਂ ਆਵਦਾ ਆਵਦੀ ਆਵਦੇ ਆਪਦਾ ਆਪਦੀ ਆਪਦੇ ' +
    'ਉਹਨੂੰ ਇਹਨੂੰ ਜਿਹਨੂੰ ਕਿਹਨੂੰ ਕੀਹਨੂੰ ਉਹਦਾ ਉਹਦੀ ਉਹਦੇ ਇਹਦਾ ਇਹਦੀ ਇਹਦੇ ਜਿਹਦਾ ਜਿਹਦੀ ਜਿਹਦੇ ਕਿਹਦਾ ਕਿਹਦੀ ਕਿਹਦੇ ਕੀਹਦਾ ਕੀਹਦੀ ਕੀਹਦੇ ' +
    'ਬਾਹਲਾ ਬਾਹਲੀ ਬਾਹਲੇ ਬਾਹਲੀਆਂ ਬਹੁਤੀ ਬਹੁਤੇ ਬਹੁਤਾ ਭੋਰਾ ਰਤਾ ਮਾੜਾ ਜ਼ਰਾ ਜਮਾਂ ਉੱਕਾ ' +
    'ਕਿੱਦਾਂ ਏਦਾਂ ਓਦਾਂ ਜਿੱਦਾਂ ਇੱਦਾਂ ਉੱਦਾਂ ਐਂ ਐਦਾਂ ਊਂ ਐਵੇਂ ਇੰਜ ਉਂਜ ਜਿਵੇਂ ਕਿਵੇਂ ਇਵੇਂ ਉਵੇਂ ਕੇਰਾਂ ' +
    'ਐਥੇ ਓਥੇ ਏਥੇ ਐਧਰ ਓਧਰ ਏਧਰ ਕਿੱਧਰ ਜਿੱਧਰ ਕਿੱਥੇ ਜਿੱਥੇ ਇੱਥੇ ਉੱਥੇ ਆਹ ਔਹ ਆਹਾ ' +
    'ਕੇਹੜਾ ਕੇਹੜੀ ਕੇਹੜੇ ਜੇਹੜਾ ਜੇਹੜੀ ਜੇਹੜੇ ਕਿਹੜਾ ਕਿਹੜੀ ਕਿਹੜੇ ਜਿਹੜਾ ਜਿਹੜੀ ਜਿਹੜੇ ਜੇਹਾ ਜੇਹੀ ਜੇਹੇ ਜਿਹਾ ਜਿਹੀ ਜਿਹੇ ਕੇਹਾ ਕੇਹੀ ' +
    'ਕਾਹਤੋਂ ਕਾਹਨੂੰ ਕਾਹਦਾ ਕਾਹਦੀ ਕਾਹਦੇ ਤਾਂਹੀਂ ਤਾਹੀਂ ਤਾਂਹੀਓਂ ਤਾਹੀਓਂ ਤਦੇ ' +
    'ਹੁਣੇ ਹੁਣ ਫੇਰ ਫਿਰ ਮੁੜ ਛੇਤੀ ਭਲਕੇ ਪਰਸੋਂ ਚਿਰ ਕਦੋਂ ਜਦੋਂ ਉਦੋਂ ਹਲੇ ਹਾਲੇ ਅਜੇ ਤਾਈਂ ' +
    'ਜਾਨਾ ਜਾਨਾਂ ਜਾਨੀ ਜਾਨੇ ਕਰਨਾਂ ਕਰਦਾਂ ਕਰਦੀਆਂ ਜਾਂਦਾਂ ਆਉਂਦਾਂ ਕਰਨੈ ਜਾਣੈ ਆਉਣੈ ਹੋਣੈ ਕਰਤਾ ਕਰਤੀ ਕਰਤੇ ਦੇਤਾ ਦੇਤੀ ਲੈਤਾ ਲੈਤੀ ' +
    'ਆਜਾ ਆਜੋ ਜਾਹ ਲੈਜਾ ਲੈਜੋ ਦੱਸੋ ਦਸੋ ਸੁਣੋ ਵੇਖੋ ਦੇਖੋ ਬਹਿਜਾ ਬਹਿਜੋ ਖਲੋ ਖਲੋਜਾ ' +
    'ਵੇ ਓਏ ਓਇ ਬੱਲੇ ਸ਼ਾਵਾ ਸ਼ਾਬਾਸ਼ ਅੱਛਾ ਹੱਛਾ ਚਲੋ ਚੱਲ ਵਾਹ ' +
    'ਬੇਬੇ ਬਾਪੂ ਭਾਪਾ ਬੀਜੀ ਭਾਬੀ ਭਾਜੀ ਭੈਣਜੀ ਵੀਰਾ ਵੀਰੇ ਤਾਇਆ ਤਾਈ ਭੂਆ ਫੁੱਫੜ ਮਾਸੜ ਨਿਆਣਾ ਨਿਆਣੇ ਨਿਆਣੀ ਜਵਾਕ ਜਵਾਕਾਂ ਬੁੜ੍ਹਾ ਬੁੜ੍ਹੀ ਨਿੱਕਾ ਨਿੱਕੀ ਨਿੱਕੇ'
  ).split(/\s+/).filter((w) => w && !/[^\u0A00-\u0A7F]/.test(w));

  // The Gurmukhi spellings offered for English words are accepted words too, so choosing one never gets it flagged.
  const EN_WORDS = Object.values(EN).flat().join(' ').split(' ');
  // Build the dictionary from several word lists in small steps, giving the page a breath every ~25 ms,
  // so loading 115,000 words never freezes typing or scrolling (no long tasks).
  async function buildVocab(lists) {
    const pause = () => (window.scheduler && scheduler.yield ? scheduler.yield() : new Promise((r) => setTimeout(r, 0)));
    const STEP = 4096;                                  // words per step; a step takes a few milliseconds
    const seen = new Set(), words = [];
    for (const list of lists) {
      for (let i = 0; i < list.length; i += STEP) {
        const end = Math.min(i + STEP, list.length);
        for (let j = i; j < end; j++) {
          const w = norm(list[j]);
          if (w && !seen.has(w)) { seen.add(w); words.push(w); }
        }
        await pause();
      }
    }
    const rank = new Map(), byLen = new Map();
    for (let i = 0; i < words.length; i += STEP) {
      const end = Math.min(i + STEP, words.length);
      for (let j = i; j < end; j++) {
        const w = words[j], n = w.length;               // Gurmukhi letters are single UTF-16 units, so length = letters
        rank.set(w, j);
        let b = byLen.get(n); if (!b) byLen.set(n, (b = [])); b.push(w);
      }
      await pause();
    }
    return { words, rank, byLen };
  }

  window.BoloRules = { norm, nasalFix, toneVariants, isLatin, english, buildVocab, DIALECT: [...new Set(DIALECT.concat(EN_WORDS).map(norm))] };
})();
