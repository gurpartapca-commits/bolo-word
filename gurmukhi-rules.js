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

  // 2c. Tone written with ਹ (Gill & Gleason, A Reference Grammar of Punjabi, 4.7–4.9 and 4.11).
  // Speech services spell what they hear, so the silent ਹ that carries the tone goes missing:
  //   ੍ਹ under ਨ ਣ ਮ ਲ ੜ ਰ ਵ (ਪੜ → ਪੜ੍ਹ, ਕੱਲ → ਕੱਲ੍ਹ);
  //   ਿ/ੁ before ਹ heard as ੇ/ੋ (ਕੇੜਾ → ਕਿਹੜਾ), ਹਿ/ਹੁ heard as ੈ/ੌ (ਕੈਣਾ → ਕਹਿਣਾ, ਵੌਟੀ → ਵਹੁਟੀ);
  //   ਾਉ heard as ੌ (ਔਣਾ → ਆਉਣਾ); a final ਹ after a long vowel (ਰਾ → ਰਾਹ, ਮੀਂ → ਮੀਂਹ);
  //   and the ੱ (addak) before a tone letter after a short vowel (ਮਝ → ਮੱਝ, ਦੁਧ → ਦੁੱਧ).
  const SONORANT = new Set(['ਨ', 'ਣ', 'ਮ', 'ਲ', 'ੜ', 'ਰ', 'ਵ']);
  const TONE_LETTERS = new Set(['ਘ', 'ਝ', 'ਢ', 'ਧ', 'ਭ']);
  const LONG = new Set(['ਾ', 'ੀ', 'ੂ', 'ੇ', 'ੋ']);
  const isCons = (c) => (c >= 'ਕ' && c <= 'ਹ') || c === 'ੜ' || (c >= '\u0A59' && c <= '\u0A5E') || c === '਼';
  function hVariants(w) {
    const ch = [...norm(w)], out = [];
    const at = (i, ins, del = 0) => out.push(ch.slice(0, i).concat(ins, ch.slice(i + del)).join(''));
    ch.forEach((c, i) => {
      const next = ch[i + 1], prev = ch[i - 1];
      if (SONORANT.has(c) && next !== '੍' && next !== '਼') at(i + 1, ['੍', 'ਹ']);
      if (isCons(prev)) {
        if (c === 'ੇ') at(i, ['ਿ', 'ਹ'], 1);
        if (c === 'ੋ') at(i, ['ੁ', 'ਹ'], 1);
        // after ਿ/ੁ a nasal is written with tippi (ਰੈਂਦਾ → ਰਹਿੰਦਾ)
        const tip = next === 'ਂ' ? 2 : 1, tail = next === 'ਂ' ? ['ੰ'] : [];
        if (c === 'ੈ') at(i, ['ਹ', 'ਿ', ...tail], tip);
        if (c === 'ੌ') { at(i, ['ਹ', 'ੁ', ...tail], tip); at(i, ['ਾ', 'ਉ'], 1); }
      }
      if (c === 'ਔ') at(i, ['ਆ', 'ਉ'], 1);
      if (TONE_LETTERS.has(c) && i > 0 && prev !== 'ੱ' && (isCons(prev) || prev === 'ਿ' || prev === 'ੁ')) at(i, ['ੱ']);
    });
    const last = ch[ch.length - 1];
    if (LONG.has(last) || (last === 'ਂ' && LONG.has(ch[ch.length - 2]))) out.push(ch.join('') + 'ਹ');
    return out.map(norm);
  }
  // Every "a tone mark went missing" spelling of a word, including a plain letter swapped for
  // a tone letter that also lost its ੱ (ਮਜ → ਮੱਝ). The caller keeps only known words.
  function restoreVariants(w) {
    const t = toneVariants(w), more = [];
    for (const v of t) for (const x of hVariants(v)) if (x.split('ੱ').length > norm(w).split('ੱ').length) more.push(x);
    const n = norm(w);
    return [...new Set(t.concat(hVariants(w), more))].filter((v) => v !== n);
  }

  // 2d. Regular word forms (Gill & Gleason, A Reference Grammar of Punjabi, 5.4, 5.8, 5.16).
  // A form counts as correct when its base word is known and the ending is a regular one:
  //   verbs: ਚੂਪਣਾ → ਚੂਪਦਾ/ਦੀ/ਦੇ/ਦੀਆਂ, ਚੂਪਿਆ/ਪੀ/ਪੇ/ਪੀਆਂ, ਚੂਪਾਂਗਾ…, ਚੂਪੋ, ਚੂਪੀਏ, ਚੂਪੀਦਾ…;
  //   nouns and adjectives in ਾ: ਮੁੰਡਾ → ਮੁੰਡੇ, ਮੁੰਡਿਆਂ, ਮੁੰਡਿਆ, ਮੁੰਡਿਓ (and ਚੰਗਾ → ਚੰਗੀ, ਚੰਗੀਆਂ);
  //   feminines in ੀ: ਕੁੜੀ → ਕੁੜੀਆਂ, ਕੁੜੀਏ, ਕੁੜੀਓ; other nouns: ਰਾਤ → ਰਾਤਾਂ, ਪਿੰਡ → ਪਿੰਡਾਂ.
  // Returns the base word, or null. `has` says whether a word is in the dictionary.
  // Word endings, following the paradigms of Punjabi University, Patiala's Punjabi morphological generator
  // (Advanced Centre for Technical Development of Punjabi Language, Literature & Culture), used with permission.
  // After a consonant stem (ਲਿਖ → ਲਿਖਦਾ, ਲਿਖਦੀਆਂ, ਲਿਖਾਂਗੇ, ਲਿਖੀਦਾ, ਲਿਖਕੇ). Endings that start with ਣ/ਨ must use the
  // same letter as the verb's own infinitive (ਕਰਨਾ → ਕਰਨਗੇ, ਬੋਲਣਾ → ਬੋਲਣਗੇ, never ਕਰਣਗੇ).
  const VERB_ENDS = ['ਦਾ', 'ਦੀ', 'ਦੇ', 'ਦੀਆਂ', 'ਦਿਆਂ', 'ਦੋਂ', 'ਦੀਓਂ', 'ਦਿਓ', 'ਦੀਓ', 'ਿਆ', 'ੀ', 'ੇ', 'ੀਆਂ', 'ਿਆਂ',
    'ੂੰਗਾ', 'ੂੰਗੀ', 'ਾਂਗਾ', 'ਾਂਗੀ', 'ਾਂਗੇ', 'ਾਂਗੀਆਂ', 'ੇਂਗਾ', 'ੇਂਗੀ', 'ੋਗੇ', 'ੋਗੀਆਂ', 'ੇਗਾ', 'ੇਗੀ',
    'ੂੰ', 'ੂ', 'ਾਂ', 'ੀਏ', 'ੇਂ', 'ੋ', 'ੀਂ', 'ੀਦਾ', 'ੀਦੀ', 'ੀਦੇ', 'ੀਦੀਆਂ', 'ਿਓ', 'ਕੇ'];
  const NASAL_ENDS = ['ਾ', 'ੀ', 'ੇ', 'ੀਆਂ', '', 'ੋਂ', 'ਗੇ', 'ਗੀਆਂ'];   // after the infinitive's ਣ or ਨ
  // Standard spelling writes ਨ after ਰ ਣ ੜ (ਕਰਨਾ, ਸੁਣਨਾ, ਪੜ੍ਹਨਾ) and ਣ elsewhere (ਲਿਖਣਾ); older spellings are accepted only when the dictionary has no standard one.
  const nasalFor = (stem) => (/[ਰਣੜ](\u0A4Dਹ)?$/.test(stem) ? 'ਨ' : 'ਣ');
  // After a vowel stem (ਖਾ → ਖਾਂਦਾ, ਖਾਈਦਾ, ਖਾਊ, ਖਾਏਗਾ, ਖਾਵੇਗਾ; ਬਣਾ → ਬਣਾਉਂਦਾ, ਬਣਾਉਣਗੇ, ਬਣਾਇਆ).
  const VOWEL_VERB_ENDS = ['ਂਦਾ', 'ਂਦੀ', 'ਂਦੇ', 'ਂਦੀਆਂ', 'ਂਦਿਆਂ', 'ਂਦੋਂ', 'ਂਦੀਓਂ', 'ਂਦਿਓ', 'ਂਦੀਓ',
    'ਵਾਂ', 'ਵੇ', 'ਵੇਂ', 'ਵੀਏ', 'ਵੋ', 'ਵਾਂਗਾ', 'ਵਾਂਗੀ', 'ਵਾਂਗੇ', 'ਵਾਂਗੀਆਂ', 'ਵੇਂਗਾ', 'ਵੇਂਗੀ', 'ਵੇਗਾ', 'ਵੇਗੀ', 'ਵੋਗੇ', 'ਵੋਗੀਆਂ',
    'ਊਂ', 'ਊ', 'ਈਂ', 'ਇਓ', 'ਏ', 'ਈ', 'ਈਆਂ', 'ਇਆ', 'ਇਆਂ', 'ਈਏ', 'ਏਂ', 'ਓ', 'ਈਦਾ', 'ਈਦੇ', 'ਈਦੀ', 'ਈਦੀਆਂ',
    'ਏਂਗਾ', 'ਏਂਗੀ', 'ਓਗੇ', 'ਓਗੀਆਂ', 'ਏਗਾ', 'ਏਗੀ', 'ਕੇ', 'ਣਗੇ', 'ਣਗੀਆਂ', 'ਣਾ', 'ਣ', 'ਣੀ', 'ਣੇ', 'ਣੀਆਂ', 'ਣੋਂ'];
  // ਲੈ, ਪੈ, ਦੇ drop their vowel before these (ਲੈਣਾ → ਲਵਾਂਗਾ, ਲਈਏ, ਲਊ; ਪੈਣਾ → ਪਏਗਾ; ਦੇਣਾ → ਦਏਗਾ).
  const SHORT_VERB_ENDS = ['ਊਂ', 'ਊ', 'ਈਂ', 'ਇਓ', 'ਏ', 'ਈ', 'ਈਆਂ', 'ਈਏ', 'ਏਂ', 'ਓ', 'ਈਦਾ', 'ਈਦੇ', 'ਈਦੀ', 'ਈਦੀਆਂ',
    'ਵਾਂ', 'ਵਾਂਗਾ', 'ਵਾਂਗੀ', 'ਵਾਂਗੇ', 'ਵਾਂਗੀਆਂ', 'ਵੇਂਗਾ', 'ਵੇਂਗੀ', 'ਵੇਗਾ', 'ਵੇਗੀ', 'ਵੋਗੇ', 'ਵੋਗੀਆਂ', 'ਏਂਗਾ', 'ਏਂਗੀ', 'ਓਗੇ', 'ਓਗੀਆਂ', 'ਏਗਾ', 'ਏਗੀ'];
  // ਕਹਿ, ਰਹਿ, ਸਹਿ: ਕਹਿੰਦਾ, ਕਹਿੰਦੋਂ, and with ਿ dropped before a vowel ending (ਕਹਾਂ, ਕਹੇਗਾ, ਰਹੂ, ਕਹੀਦਾ).
  const HI_ENDS = ['ੰਦਾ', 'ੰਦੀ', 'ੰਦੇ', 'ੰਦੀਆਂ', 'ੰਦਿਆਂ', 'ੰਦੋਂ', 'ੰਦੀਓਂ', 'ੰਦਿਓ', 'ੰਦੀਓ', 'ਣਗੇ', 'ਣਗੀਆਂ', 'ਣ', 'ਣੀ', 'ਣੇ', 'ਣੀਆਂ', 'ਣੋਂ', 'ਕੇ'];
  // Irregular forms from the same source that no rule can build.
  const IRREGULAR = new Map(Object.entries({ 'ਹੋਣਾ': 'ਹੁੰਦਾ ਹੁੰਦੀ ਹੁੰਦੇ ਹੁੰਦੀਆਂ ਹੁੰਦਿਆਂ ਹੁੰਦੋਂ ਹੁੰਦੀਓਂ ਹੁੰਦਿਓ ਹੁੰਦੀਓ',
    'ਜਾਣਾ': 'ਗਿਆ ਗਏ ਗਈ ਗਈਆਂ ਗਿਆਂ', 'ਕਰਨਾ': 'ਕੀਤਾ ਕੀਤੇ ਕੀਤੀ ਕੀਤੀਆਂ ਕੀਤਿਆਂ',
    'ਦੇਣਾ': 'ਦਿੰਦਾ ਦਿੰਦੇ ਦਿੰਦੀ ਦਿੰਦੀਆਂ ਦਿੰਦਿਆਂ ਦਿੱਤਾ ਦਿੱਤੇ ਦਿੱਤੀ ਦਿੱਤੀਆਂ ਦਿੱਤਿਆਂ ਦਿਆਂ ਦਿਓ ਦਿਆਂਗਾ ਦਿਆਂਗੀ ਦਿਆਂਗੇ ਦਿਆਂਗੀਆਂ ਦਿਓਗੇ ਦਿਓਗੀਆਂ',
    'ਲੈਣਾ': 'ਲਿਆ ਲਿਆਂ', 'ਪੈਣਾ': 'ਪਿਆ ਪਿਆਂ', 'ਕਹਿਣਾ': 'ਕਿਹਾ', 'ਰਹਿਣਾ': 'ਰਿਹਾ',
    'ਦੇਖਣਾ': 'ਡਿੱਠਾ ਡਿੱਠੇ ਡਿੱਠੀ ਡਿੱਠੀਆਂ ਡਿੱਠਿਆਂ', 'ਸੌਣਾ': 'ਸੁੱਤਾ ਸੁੱਤੇ ਸੁੱਤੀ ਸੁੱਤੀਆਂ ਸੁੱਤਿਆਂ',
    'ਖਾਣਾ': 'ਖਾਧਾ ਖਾਧੇ ਖਾਧੀ ਖਾਧੀਆਂ ਖਾਧਿਆਂ', 'ਪੀਣਾ': 'ਪੀਤਾ ਪੀਤੇ ਪੀਤੀ ਪੀਤੀਆਂ ਪੀਤਿਆਂ',
    'ਗੁੰਨ੍ਹਣਾ': 'ਗੁੱਧਾ ਗੁੱਧੇ ਗੁੱਧੀ ਗੁੱਧੀਆਂ ਗੁੱਧਿਆਂ' }).flatMap(([inf, fs]) => fs.split(' ').map((f) => [f, inf])));
  const A_ENDS = ['ੇ', 'ਿਆਂ', 'ਿਆ', 'ਿਓ', 'ਿਓਂ', 'ੀ', 'ੀਆਂ'];   // after dropping the final ਾ (ਕਮਰਾ → ਕਮਰਿਓਂ)
  const I_ENDS = ['ਆਂ', 'ਏ', 'ਓ', 'ਓਂ'];                    // after a final ੀ (ਕੁਰਸੀ → ਕੁਰਸੀਓਂ)
  const U_ENDS = ['ਆਂ', 'ਓਂ', 'ਓ'];                          // after a final ੂ (ਆਲੂ → ਆਲੂਆਂ)
  const C_ENDS = ['ਾਂ', 'ੋਂ', 'ੀਂ'];                             // after a final consonant
  // Small slips that speech services make: a lost ਂ ੰ ੱ, a short/long vowel mix-up, or a lost tone mark.
  function nearSpellings(w) {
    const ch = [...norm(w)], out = restoreVariants(w);
    const SWAP = { 'ਿ': 'ੀ', 'ੀ': 'ਿ', 'ੁ': 'ੂ', 'ੂ': 'ੁ' };
    for (let i = 1; i <= ch.length; i++) {
      for (const m of ['ਂ', 'ੰ', 'ੱ']) out.push(ch.slice(0, i).concat(m, ch.slice(i)).join(''));
      if (SWAP[ch[i]]) out.push(ch.slice(0, i).concat(SWAP[ch[i]], ch.slice(i + 1)).join(''));
    }
    return out.map(norm);
  }
  // The dictionary word a form belongs to, by the rules above alone.
  function formBase(n, has) {
    const L = n.length;
    if (IRREGULAR.has(n) && has(IRREGULAR.get(n))) return IRREGULAR.get(n);
    const inf = (stem) => (has(stem + 'ਣਾ') ? stem + 'ਣਾ' : has(stem + 'ਨਾ') ? stem + 'ਨਾ' : null);
    for (const e of VERB_ENDS) if (n.endsWith(e) && L - e.length >= 2) {
      const stem = n.slice(0, -e.length), last = stem[stem.length - 1];
      if (isCons(last) && inf(stem)) return inf(stem);
      if (last === 'ਹ' && /^[ਾਿੀੁੂੇੈੋੌ]/.test(e) && has(stem + 'ਿਣਾ')) return stem + 'ਿਣਾ';   // ਕਹਾਂ, ਰਹੇਗਾ
    }
    for (const nas of ['ਣ', 'ਨ']) for (const e of NASAL_ENDS) {
      const tail = nas + e;
      if (n.endsWith(tail) && L - tail.length >= 2) {
        const stem = n.slice(0, -tail.length), std = nasalFor(stem);
        const other = nas === 'ਣ' ? 'ਨ' : 'ਣ';
        // The standard spelling counts even where the dictionary has only the old one (ਵਿਸਾਰਣਾ → ਵਿਸਾਰਨਾ, ਜਗਨਾ → ਜਗਣਾ).
        if (isCons(stem[stem.length - 1]) && ((has(stem + nas + 'ਾ') && (nas === std || !has(stem + std + 'ਾ'))) || (nas === std && has(stem + other + 'ਾ')))) return has(stem + nas + 'ਾ') ? stem + nas + 'ਾ' : stem + other + 'ਾ';
      }
    }
    for (const e of VOWEL_VERB_ENDS) if (n.endsWith(e) && L - e.length >= 1) {
      const stem = n.slice(0, -e.length);
      if (LONG.has(stem[stem.length - 1]) || /[ਉਆਈਊਏਐਓਔ]$/.test(stem)) {
        for (const v of [stem + 'ਣਾ', stem + 'ਉਣਾ', stem.replace(/ਉ$/, '') + 'ਉਣਾ']) if (has(v)) return v;
        // Causatives in -ਵਾਉਣਾ are regular whenever the plain verb is known (ਕਰਨਾ → ਕਰਵਾਉਣਾ, ਲਿਖਣਾ → ਲਿਖਵਾਉਣਾ).
        const c = stem.replace(/ਉ$/, '');
        if (c.endsWith('ਵਾ') && c.length >= 4 && inf(c.slice(0, -2))) return c + 'ਉਣਾ';
        if (c.endsWith('ਾ') && c.length >= 3 && isCons(c[c.length - 2]) && inf(c.slice(0, -1))) return c + 'ਉਣਾ';   // ਖੜ੍ਹਨਾ → ਖੜ੍ਹਾਉਣਾ
      }
    }
    for (const e of SHORT_VERB_ENDS) if (n.endsWith(e) && L - e.length >= 1) {
      const stem = n.slice(0, -e.length);
      if (stem.length === 1 && isCons(stem)) for (const v of [stem + 'ੈਣਾ', stem + 'ੇਣਾ']) if (has(v)) return v;
    }
    for (const e of HI_ENDS) if (n.endsWith('ਹਿ' + e) && has(n.slice(0, -e.length) + 'ਣਾ')) return n.slice(0, -e.length) + 'ਣਾ';
    for (const e of A_ENDS) if (n.endsWith(e) && L - e.length >= 2 && has(n.slice(0, -e.length) + 'ਾ') && !(e === 'ਿਓਂ' && n.slice(0, -e.length).endsWith('ਦ'))) return n.slice(0, -e.length) + 'ਾ';
    for (const e of I_ENDS) if (n.endsWith('ੀ' + e) && has(n.slice(0, -e.length))) return n.slice(0, -e.length);
    for (const e of U_ENDS) if (n.endsWith('ੂ' + e) && n.length - e.length >= 2 && has(n.slice(0, -e.length))) return n.slice(0, -e.length);
    for (const e of C_ENDS) if (n.endsWith(e) && L - e.length >= 2) { const b = n.slice(0, -e.length); if (b.length >= 3 && isCons(b[b.length - 1]) && has(b)) return b; }
    return null;
  }
  // isModern (optional) says whether a word is in the modern everyday list; it breaks ties between old and modern spellings.
  function inflectionBase(w, has, isModern) {
    const n = norm(w);
    if (n.length < 2) return null;
    const base = formBase(n, has);
    if (!base) return null;
    // If a tiny fix turns it into a known word that is not just another form of the same word (ਛੋਟਿਆਂ / ਛੋਟੀਆਂ),
    // it's more likely a slip than a rare form: don't accept it.
    // An old dictionary word does not make a modern word's form a slip (ਢੋਲਣਾ does not block ਡੋਲਦੀਆਂ).
    if (nearSpellings(n).some((v) => { if (v === n || v === base || !has(v)) return false; const b = formBase(v, has) || v; return b !== base && formBase(b, has) !== base && !(isModern && isModern(base) && !isModern(b)); })) return null;
    // A small slip counts against forms the rules build too, when it points to a modern word and this one is not:
    // ਕਟਦੋਂ (from the old spelling ਕਟਣਾ) is a slip for ਕੱਟਦੋਂ (ਕੱਟਣਾ), though neither form is listed.
    // Also ਸੀਖਾਉਣਾ → ਸਿਖਾਉਣਾ, ਘੂੰਮਣਗੇ → ਘੁੰਮਣਗੇ.
    // A base that only a rule builds (ਸੀਖਾਉਣਾ) also loses to a dictionary word nearby (ਸਿਖਾਉਣਾ); a ਣ/ਨ swap counts as a slip here.
    const weak = (isModern && !isModern(base)) || !has(base);
    if (weak) {
      const swaps = [...n].flatMap((c, i) => (c === 'ਣ' || c === 'ਨ' ? [n.slice(0, i) + (c === 'ਣ' ? 'ਨ' : 'ਣ') + n.slice(i + 1)] : []));
      for (const v of nearSpellings(n).concat(swaps)) if (v !== n && !has(v)) {
        const b = formBase(v, has);
        if (b && b !== base && formBase(b, has) !== base && ((isModern && isModern(b) && !isModern(base)) || (has(b) && !has(base)))) return null;
      }
    }
    return base;
  }

  // 2e. Repairing pasted Punjabi that comes out wrong.
  // (a) Text copied from many PDFs puts ਿ before its letter, the way it is drawn (ਿਕਸਾਨ instead of ਕਿਸਾਨ).
  const C = '[\u0A15-\u0A39\u0A59-\u0A5E]\u0A3C?';
  const MISPLACED_SIHARI = new RegExp('(^|[^\u0A15-\u0A39\u0A59-\u0A5E\u0A3C\u0A4D])\u0A3F(' + C + '(?:\u0A4D' + C + ')*)', 'gu');
  const hasMisplacedSihari = (t) => { MISPLACED_SIHARI.lastIndex = 0; return MISPLACED_SIHARI.test(t); };
  const fixSihariOrder = (t) => norm(t.replace(MISPLACED_SIHARI, '$1$2\u0A3F'));
  // (b) Text typed in an old Punjabi font (AnmolLipi, Joy, Asees…) pastes as English letters (pMjwbI = ਪੰਜਾਬੀ).
  // Returns the font's encoding if the clipboard names an old font, 'guess' if the text merely looks like one, or null.
  function legacyCandidate(plain, html) {
    if (!plain || /[\u0A00-\u0A7F]/.test(plain)) return null;
    const fonts = [...String(html || '').matchAll(/font-family:\s*([^;"]+)/gi)].map((m) => m[1].replace(/['"&;]|quot/g, '').split(',')[0].trim());
    if (fonts.length && window.BoloLegacy) for (const f of fonts) { const e = window.BoloLegacy.encodingForFont(f); if (e) return e; }
    if (fonts.some((f) => /anmol|gurbani|akhar|joy|asees|satluj|anandpur|sony|prabhki|webakhar|gurmukhi|punjabi/i.test(f))) return 'font';
    const letters = (plain.match(/[A-Za-z]/g) || []).length;
    if (letters < 4) return null;
    // English text has common English words; old-font Punjabi almost never does.
    const words = plain.toLowerCase().match(/[a-z']+/g) || [];
    const english = words.filter((w) => /^(the|and|is|are|to|of|in|it|you|i|a|for|on|with|this|that|was|be|have|not|my|we|me|your)$/.test(w)).length;
    return english / Math.max(1, words.length) < 0.08 ? 'guess' : null;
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

  window.BoloRules = { norm, formBase, nasalFix, toneVariants, hVariants, restoreVariants, inflectionBase, hasMisplacedSihari, fixSihariOrder, legacyCandidate, isLatin, english, buildVocab, DIALECT: [...new Set(DIALECT.concat(EN_WORDS).map(norm))] };
})();
