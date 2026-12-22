/* Bolo Punjabi — Punjabi grammar check, run entirely in this browser (nothing is sent anywhere).
   Careful by design: it only speaks up where a rule of standard Punjabi grammar is clear.
   "Sure" fixes (firm: true) are ones where the meaning cannot be in doubt (ਮੈਂ ਨੂੰ → ਮੈਨੂੰ, spacing around ।);
   everything else is a suggestion that the writer accepts or ignores.
   Exposes window.BoloGrammar = { check(text, opts), fixFirm(text, opts) }.
   opts: { has(w): word is in the dictionary, known(w): dictionary or a regular form of a dictionary word,
           base(w): the dictionary word a form belongs to (e.g. ਜਾਂਦਾ → ਜਾਣਾ), or null } */
(function () {
  'use strict';
  const N = (s) => String(s).normalize('NFC');
  const WORD = /[\u0A01-\u0A75]+/g;
  const isCons = (c) => /[\u0A15-\u0A39\u0A59-\u0A5E]/.test(c || '');

  // ---- Pronouns with postpositions -----------------------------------------------------------
  // In standard Punjabi these pronouns take a special form before ਨੂੰ, ਦਾ and the like; written apart they are a slip.
  const PRON = {
    'ਮੈਂ': { obl: 'ਮੇਰ', nu: 'ਮੈਨੂੰ', thon: 'ਮੈਥੋਂ' },
    'ਤੂੰ': { obl: 'ਤੇਰ', nu: 'ਤੈਨੂੰ', thon: 'ਤੈਥੋਂ' },
    'ਅਸੀਂ': { obl: 'ਸਾਡ', nu: 'ਸਾਨੂੰ', thon: 'ਸਾਥੋਂ' },
    'ਤੁਸੀਂ': { obl: 'ਤੁਹਾਡ', nu: 'ਤੁਹਾਨੂੰ', thon: 'ਤੁਹਾਥੋਂ' },
  };
  const PRON_ALIAS = { 'ਮੈ': 'ਮੈਂ', 'ਤੂ': 'ਤੂੰ', 'ਅਸੀ': 'ਅਸੀਂ', 'ਤੁਸੀ': 'ਤੁਸੀਂ' };
  const pron = (w) => (PRON[w] ? w : PRON_ALIAS[w] || null);
  // ਉਹ / ਇਹ / ਕੌਣ / ਜੋ have a singular and a plural form before a postposition.
  const DEM = { 'ਉਹ': ['ਉਸ', 'ਉਨ੍ਹਾਂ'], 'ਇਹ': ['ਇਸ', 'ਇਨ੍ਹਾਂ'], 'ਕੌਣ': ['ਕਿਸ', 'ਕਿਨ੍ਹਾਂ'], 'ਜੋ': ['ਜਿਸ', 'ਜਿਨ੍ਹਾਂ'] };
  const GEN = { 'ਦਾ': 'ਾ', 'ਦੀ': 'ੀ', 'ਦੇ': 'ੇ', 'ਦੀਆਂ': 'ੀਆਂ' };
  // Words that make ਦੇ / ਲਈ a verb rather than a postposition (ਮੈਂ ਦੇ ਦਿਆਂਗਾ, ਮੈਂ ਲਈ ਸੀ).
  const VERB_AFTER_DE = /^(ਦਿ|ਦੇਵ|ਦਵ|ਦੇਣ|ਦੇਂ|ਦੇਈ|ਸਕ|ਰਿਹ|ਰਹ|ਚੁੱਕ|ਚੁਕ|ਛੱਡ|ਦੇਂਦ|ਦਿੰਦ|ਦਿੱਤ|ਦੇਈਏ|ਦੇਵਾਂ|ਦੇਣਾ|ਦੇ$|ਦਿਓ)/;
  const AUX = new Set(['ਹੈ', 'ਹੈਂ', 'ਹਾਂ', 'ਹੋ', 'ਹਨ', 'ਸੀ', 'ਸਾਂ', 'ਸਨ', 'ਸੋ', 'ਸੀਗਾ', 'ਸੀਗੇ', 'ਸੀਗੀ', 'ਨੇ']);

  // ---- Agreement with ਮੈਂ, ਅਸੀਂ, ਤੂੰ, ਤੁਸੀਂ ------------------------------------------------------
  const PERSON = { 'ਮੈਂ': '1s', 'ਅਸੀਂ': '1p', 'ਤੂੰ': '2s', 'ਤੁਸੀਂ': '2p' };
  const COPULA = { '1s': 'ਹਾਂ', '1p': 'ਹਾਂ', '2s': 'ਹੈਂ', '2p': 'ਹੋ' };
  const PRESENT_AUX = new Set(['ਹੈ', 'ਹੈਂ', 'ਹਾਂ', 'ਹੋ', 'ਹਨ']);
  // Another subject in the clause means the pronoun may not be its subject.
  const OTHER_SUBJECT = new Set(['ਉਹ', 'ਇਹ', 'ਕੋਈ', 'ਸਭ', 'ਸਾਰੇ', 'ਲੋਕ', 'ਮੈਨੂੰ', 'ਤੈਨੂੰ', 'ਸਾਨੂੰ', 'ਤੁਹਾਨੂੰ', 'ਨੂੰ', 'ਨੇ', 'ਕੌਣ', 'ਜੋ', 'ਜਿਹੜਾ', 'ਜਿਹੜੀ', 'ਜਿਹੜੇ', 'ਚਾਹੀਦਾ', 'ਚਾਹੀਦੀ', 'ਚਾਹੀਦੇ', 'ਪੈਂਦਾ', 'ਪੈਂਦੀ', 'ਲੱਗਦਾ', 'ਲੱਗਦੀ', 'ਲਗਦਾ', 'ਲਗਦੀ']);
  // Words that end a clause: a new subject and verb may follow.
  const CLAUSE_BREAK = new Set(['ਕਿ', 'ਜੋ', 'ਜਦੋਂ', 'ਜਦ', 'ਜੇ', 'ਜੇਕਰ', 'ਕਿਉਂਕਿ', 'ਅਤੇ', 'ਤੇ', 'ਪਰ', 'ਪਰੰਤੂ', 'ਤਾਂ', 'ਤਾਂਕਿ', 'ਜਿਵੇਂ', 'ਜਿੱਥੇ', 'ਜਿਸ', 'ਜਿਨ੍ਹਾਂ', 'ਜਾਂ', 'ਬਲਕਿ', 'ਸਗੋਂ', 'ਜਿਹੜਾ', 'ਜਿਹੜੀ', 'ਜਿਹੜੇ', 'ਕਿਉਂ']);
  // Perfect participles: with ਮੈਂ etc. they may follow the object instead (ਮੈਂ ਖਾਣਾ ਖਾਧਾ ਹੈ), so they are left alone.
  const IRREG_PERFECT = /^(ਕੀਤ|ਦਿੱਤ|ਦਿਤ|ਖਾਧ|ਪੀਤ|ਸੁੱਤ|ਡਿੱਠ|ਗੁੱਧ|ਲਿਆ|ਲਈ|ਲਏ|ਪਿਆ|ਪਈ|ਪਏ|ਕਿਹਾ|ਕਹੀ|ਕਹੇ|ਗਿਆ|ਗਈ|ਗਏ)/;
  const PROGRESSIVE = new Set(['ਰਿਹਾ', 'ਰਹੀ', 'ਰਹੇ', 'ਰਹੀਆਂ']);
  // Future endings: [ending, person, gender-number, stem type].
  const FUT = [];
  for (const [p, c, v] of [['1s', 'ਾਂਗ', 'ਵਾਂਗ'], ['1p', 'ਾਂਗ', 'ਵਾਂਗ'], ['2s', 'ੇਂਗ', 'ਏਂਗ|ਵੇਂਗ'], ['2p', 'ੋਗ', 'ਓਗ|ਵੋਗ'], ['3s', 'ੇਗ', 'ਏਗ|ਵੇਗ'], ['3p', 'ਣਗ|ਨਗ', 'ਣਗ']]) {
    const gs = p.endsWith('s') ? [['ਾ', 'm'], ['ੀ', 'f']] : [['ੇ', 'm'], ['ੀਆਂ', 'f']];
    for (const [g, gn] of gs) {
      for (const e of c.split('|')) FUT.push([e + g, p, gn, 'c']);
      for (const e of v.split('|')) FUT.push([e + g, p, gn, 'v']);
    }
  }
  FUT.sort((a, b) => b[0].length - a[0].length);
  const FUT_TARGET = { '1s': { c: ['ਾਂਗ'], v: ['ਵਾਂਗ'] }, '1p': { c: ['ਾਂਗ'], v: ['ਵਾਂਗ'] }, '2s': { c: ['ੇਂਗ'], v: ['ਵੇਂਗ', 'ਏਂਗ'] }, '2p': { c: ['ੋਗ'], v: ['ਓਗ', 'ਵੋਗ'] } };
  const plural = (p) => p.endsWith('p');

  // ---- Nouns before postpositions ----------------------------------------------------------------
  const POSTP = new Set(['ਨੂੰ', 'ਨੇ', 'ਤੋਂ', 'ਵਿੱਚ', 'ਵਿਚ', 'ਲਈ', 'ਦਾ', 'ਦੀ', 'ਦੇ', 'ਦੀਆਂ', 'ਕੋਲ', 'ਵੱਲ', 'ਤੱਕ', 'ਬਾਰੇ', 'ਉੱਤੇ', 'ਵਾਂਗ', 'ਵਾਸਤੇ', 'ਨਾਲ']);
  const LOST_BINDI = new Set(['ਵਾਲਾਂ', 'ਪਹਿਲਾਂ', 'ਹੇਠਾਂ', 'ਅਗਾਂਹ', 'ਪਿਛਾਂਹ', 'ਉਤਾਂਹ', 'ਥਾਂ', 'ਤਾਂ', 'ਜਾਂ', 'ਹਾਂ', 'ਨਾਂ', 'ਮਾਂ', 'ਗਾਂ', 'ਛਾਂ', 'ਕਾਂ', 'ਸਾਹਾਂ']);
  // After ਦਾ / ਦੀ / ਸਮੇਂ / ਕਰਕੇ a word in ਨਾ is usually a noun (ਪ੍ਰੇਰਨਾ ਦਾ ਸੋਮਾ, ਸਮੇਂ ਦੀ ਲੋੜ), so only these count.
  const INF_POSTP = new Set(['ਲਈ', 'ਤੋਂ', 'ਵਾਸਤੇ', 'ਵੇਲੇ', 'ਬਿਨਾਂ']);

  // ---- Other ----------------------------------------------------------------------------------
  const REPEAT_SLIP = new Set(['ਦਾ', 'ਦੀ', 'ਦੀਆਂ', 'ਨੂੰ', 'ਤੋਂ', 'ਵਿੱਚ', 'ਵਿਚ', 'ਹੈ', 'ਹਨ', 'ਅਤੇ', 'ਕਿ', 'ਲਈ', 'ਨੇ']);   // not ਦੇ ਦੇ ("give!") or ਸੀ ਸੀ (initials)
  const QWORDS = new Set(['ਕੀ', 'ਕਿਉਂ', 'ਕਿੱਥੇ', 'ਕਿੱਧਰ', 'ਕਿੱਥੋਂ', 'ਕੌਣ', 'ਕਦੋਂ', 'ਕਿਵੇਂ', 'ਕਿੰਨਾ', 'ਕਿੰਨੀ', 'ਕਿੰਨੇ', 'ਕਿੰਨੀਆਂ', 'ਕਿਹੜਾ', 'ਕਿਹੜੀ', 'ਕਿਹੜੇ', 'ਕਿਹੜੀਆਂ', 'ਕਿਸ', 'ਕਿਸਨੂੰ', 'ਕਿਸਦਾ']);
  // "Said / asked" in a sentence means it reports a question rather than asking one.
  const NARRATION = new Set(['ਕਿਹਾ', 'ਆਖਿਆ', 'ਪੁੱਛਿਆ', 'ਪੁਛਿਆ', 'ਬੋਲਿਆ', 'ਬੋਲੀ', 'ਦੱਸਿਆ', 'ਨੇ']);
  const PARTICLE = new Set(['ਵੀ', 'ਹੀ', 'ਤਾਂ', 'ਨਹੀਂ', 'ਨਾ', 'ਹੁਣ']);

  function tokenize(text) {
    const toks = [];
    for (const m of text.matchAll(WORD)) toks.push({ w: m[0], s: m.index, e: m.index + m[0].length });
    return toks;
  }
  // The characters between two tokens: '' / spaces only means they are neighbours in one phrase.
  const gap = (text, a, b) => text.slice(a.e, b.s);
  const adjacent = (text, a, b) => /^[ \u00A0]$/.test(gap(text, a, b));

  // Split tokens into sentences, then clauses.
  function sentences(text, toks) {
    const out = []; let cur = [];
    for (let i = 0; i < toks.length; i++) {
      cur.push(toks[i]);
      const after = i + 1 < toks.length ? gap(text, toks[i], toks[i + 1]) : text.slice(toks[i].e);
      if (/[।?!॥\n.|]/.test(after)) { out.push({ toks: cur, end: after.match(/[।?!॥\n.|]/)[0], endAt: toks[i].e + after.search(/[।?!॥\n.|]/) }); cur = []; }
    }
    if (cur.length) out.push({ toks: cur, end: '', endAt: cur[cur.length - 1].e });
    return out;
  }
  function clauses(text, sent) {
    const out = []; let cur = [];
    sent.toks.forEach((t, i) => {
      if (CLAUSE_BREAK.has(t.w) && cur.length) { out.push(cur); cur = []; }
      cur.push(t);
      const nx = sent.toks[i + 1];
      if (nx && /[,;:–—]/.test(gap(text, t, nx))) { out.push(cur); cur = []; }
    });
    if (cur.length) out.push(cur);
    return out;
  }

  function check(text, opts = {}) {
    text = N(text);
    const has = opts.has || (() => false);
    const known = opts.known || has;
    const base = opts.base || (() => null);
    const isModern = opts.isModern || (() => true);
    const isVerb = (w) => /(ਣਾ|ਨਾ)$/.test(base(w) || '');
    // ਲਿਖਿਆ / ਲਿਖੀ / ਲਿਖੇ, ਗਾਇਆ / ਗਾਈ: perfect participles.
    const isPerfect = (w) => IRREG_PERFECT.test(w) || /ਿਆਂ?$|ਇਆਂ?$/.test(w) ||
      (/(ੀਆਂ|ੀ|ੇ)$/.test(w) && known(w.replace(/(ੀਆਂ|ੀ|ੇ)$/, '') + 'ਿਆ')) ||
      (/(ਈਆਂ|ਈ|ਏ)$/.test(w) && known(w.replace(/(ਈਆਂ|ਈ|ਏ)$/, '') + 'ਇਆ'));
    const issues = [];
    const add = (s, e, fixes, firm, rule, msg) => {
      fixes = [...new Set(fixes.map(N))].filter((f) => f !== text.slice(s, e));
      if (fixes.length) issues.push({ start: s, end: e, text: text.slice(s, e), fixes, firm: !!firm, rule, msg });
    };
    const toks = tokenize(text);

    // 1. Pronoun + postposition.
    for (let i = 0; i + 1 < toks.length; i++) {
      const a = toks[i], b = toks[i + 1];
      if (!adjacent(text, a, b)) continue;
      const p = pron(a.w), nx = toks[i + 2];
      if (p) {
        const P = PRON[p];
        if (b.w === 'ਨੂੰ') add(a.s, b.e, [P.nu], true, 'pron-nu', `${p} + ਨੂੰ is written ${P.nu}.`);
        else if (b.w === 'ਨੇ') add(a.s, b.e, [p], true, 'pron-ne', `${p} takes no ਨੇ: write just ${p}.`);
        else if (b.w === 'ਦਾ' || b.w === 'ਦੀ' || b.w === 'ਦੀਆਂ') add(a.s, b.e, [P.obl + GEN[b.w]], true, 'pron-gen', `${p} + ${b.w} is written ${P.obl + GEN[b.w]}.`);
        else if (b.w === 'ਦੇ' && !(nx && adjacent(text, b, nx) && VERB_AFTER_DE.test(nx.w)) && nx) add(a.s, b.e, [P.obl + 'ੇ'], false, 'pron-gen', `If ਦੇ means "of", ${p} + ਦੇ is written ${P.obl}ੇ.`);
        else if (b.w === 'ਤੋਂ') add(a.s, b.e, [P.obl + 'ੇ ਤੋਂ', P.thon], false, 'pron-post', `${p} changes before ਤੋਂ: ${P.obl}ੇ ਤੋਂ or ${P.thon}.`);
        // Not before ਵਿਚ / ਤੱਕ: ਮੈਂ ਵਿਚ ਜਾ ਕੇ = "I went inside".
        else if (['ਬਾਰੇ', 'ਵੱਲ', 'ਵਾਸਤੇ'].includes(b.w)) add(a.s, b.e, [P.obl + 'ੇ ' + b.w], false, 'pron-post', `${p} changes before ${b.w}: ${P.obl}ੇ ${b.w}.`);
        else if (b.w === 'ਲਈ' && nx && adjacent(text, b, nx) && !AUX.has(nx.w)) add(a.s, b.e, [P.obl + 'ੇ ਲਈ'], false, 'pron-post', `If ਲਈ means "for", write ${P.obl}ੇ ਲਈ.`);
      } else if (DEM[a.w]) {
        const [sg, pl] = DEM[a.w];
        if (b.w === 'ਨੂੰ' || b.w === 'ਦਾ' || b.w === 'ਦੀ' || b.w === 'ਦੀਆਂ' || b.w === 'ਤੋਂ' || b.w === 'ਬਾਰੇ' || b.w === 'ਵੱਲ')
          add(a.s, b.e, [sg + ' ' + b.w, pl + ' ' + b.w], false, 'dem-post', `${a.w} changes before ${b.w}: ${sg} ${b.w} (one) or ${pl} ${b.w} (more than one, or respect).`);
      }
    }

    // 2. Nouns ending in ਾ before a postposition (ਮੁੰਡਾ ਨੂੰ → ਮੁੰਡੇ ਨੂੰ); infinitives (ਜਾਣਾ ਲਈ → ਜਾਣ ਲਈ).
    for (let i = 0; i + 1 < toks.length; i++) {
      const a = toks[i], b = toks[i + 1];
      if (!adjacent(text, a, b) || !a.w.endsWith('ਾ') || a.w.length < 3 || pron(a.w)) continue;
      const stem = a.w.slice(0, -1);
      if (/(ਣਾ|ਨਾ)$/.test(a.w)) {
        // Only a real verb's infinitive, spelled the standard way (ਨ after ਰ ਣ ੜ, otherwise ਣ): ਘਟਨਾ, ਯੋਜਨਾ, ਰਚਨਾ are nouns.
        const root = a.w.slice(0, -2), nas = a.w.slice(-2, -1);
        const std = /[ਰਣੜ](\u0A4Dਹ)?$/.test(root) ? 'ਨ' : 'ਣ';
        const vowelRoot = /[ਾੋੀੇੈਉ]$/.test(root);
        const verb = isModern(a.w) && INF_POSTP.has(b.w) && [...root].length >= 2 &&
          (vowelRoot ? nas === 'ਣ' && (has(root + 'ਂਦਾ') || has(root.replace(/ਉ$/, '') + 'ਉਂਦਾ'))
                     : isCons(root[root.length - 1]) && nas === std && has(root + 'ਦਾ'));
        if (verb && b.w !== 'ਦੇ') {
          const opts2 = [stem + ' ' + b.w];
          if (isModern(a.w) && has(stem + 'ੇ') && has(stem + 'ਿਆਂ')) opts2.push(stem + 'ੇ ' + b.w);   // ਖਾਣਾ = food too
          add(a.s, b.e, opts2, false, 'oblique-inf', `Before ${b.w}, the verb ${a.w} becomes ${stem} (${stem} ${b.w}).`);
        }
        continue;
      }
      if (!POSTP.has(b.w) || !(isModern(a.w) || isModern(stem + 'ੇ') || isModern(stem + 'ਿਆਂ'))) continue;   // everyday words only: names like ਰਾਜਾ, ਅੰਨਾ stay as they are
      if (b.w === 'ਦੇ' && (!toks[i + 2] || /^(ਕੇ|ਦਿ|ਦੇ|ਸਕ|ਰਿਹ|ਰਹ|ਚੁੱਕ)/.test(toks[i + 2].w) || AUX.has(toks[i + 2].w))) continue;   // ਦਰਜਾ ਦੇ ਕੇ: ਦੇ = give
      if (has(a.w.replace(/ਾ$/, 'ਾਉਣਾ')) || has(stem + 'ਉਣਾ')) continue;   // ਫੜਾ, ਮਿਲਾ: verb roots
      if ((/(ਦਾ|ਿਆ)$/.test(a.w) && isVerb(a.w)) || isPerfect(a.w)) continue;   // participles: ਕਰਦਾ, ਕੀਤਾ
      if (LOST_BINDI.has(a.w + 'ਂ')) continue;                         // ਪਹਿਲਾ ਤੋਂ: a lost bindi (ਪਹਿਲਾਂ ਤੋਂ), not a noun
      // ਪੈਰਾ ਨੂੰ: more likely a lost bindi (ਪੈਰਾਂ ਨੂੰ, "feet") than a noun in ਾ.
      const lostBindi = has(stem) && has(a.w + 'ਂ') && isModern(stem) && !isModern(a.w);   // but ਸਭਾ (assembly) is a word itself
      const masc = has(stem + 'ੇ') && has(stem + 'ਿਆਂ');
      if (lostBindi) add(a.s, a.e, masc ? [a.w + 'ਂ', stem + 'ੇ'] : [a.w + 'ਂ'], false, 'oblique', `Before ${b.w}: ${a.w}ਂ (more than one)` + (masc ? ` or ${stem}ੇ.` : '.'));
      else if (masc) {
        const alsoPlural = has(stem) && has(a.w + 'ਂ') && isModern(stem);   // ਪੈਰਾ ਨੂੰ: ਪੈਰੇ (paragraph) or ਪੈਰਾਂ (feet)
        add(a.s, a.e, alsoPlural ? [stem + 'ੇ', a.w + 'ਂ'] : [stem + 'ੇ'], false, 'oblique', `Before ${b.w}, ${a.w} changes to ${stem}ੇ (ਮੁੰਡਾ → ਮੁੰਡੇ ਨੂੰ)` + (alsoPlural ? `, or ${a.w}ਂ if you mean more than one.` : '.'));
      }
    }

    // 3. Agreement with ਮੈਂ ਅਸੀਂ ਤੂੰ ਤੁਸੀਂ: the auxiliary, the participle and the future.
    const sents = sentences(text, toks);
    for (const sent of sents) for (const cl of clauses(text, sent)) {
      const subj = pron(cl[0].w);
      if (!subj || cl.length < 2 || cl.length > 12) continue;
      if (cl.slice(1).some((t) => OTHER_SUBJECT.has(t.w) || pron(t.w))) continue;
      const person = PERSON[subj], last = cl[cl.length - 1];
      // A second verb inside means a clause within a clause (ਮੈਂ ਸੋਚਿਆ ਉਹ ਆਵੇਗਾ): leave it.
      const inner = cl.slice(1, -1);
      if (inner.some((t) => AUX.has(t.w) || isPerfect(t.w))) continue;
      // (a) present: … participle/adjective + auxiliary
      if (PRESENT_AUX.has(last.w) && cl.length >= 3) {
        let k = cl.length - 2;
        while (k > 1 && PARTICLE.has(cl[k].w)) k--;                     // look past ਵੀ, ਹੀ, ਨਹੀਂ
        const pred = cl[k];
        if (PARTICLE.has(pred.w) || !adjacent(text, cl[cl.length - 2], last)) continue;
        if (!PROGRESSIVE.has(pred.w) && isPerfect(pred.w)) continue;
        if (/(ਣਾ|ਨਾ|ਣੀ|ਨੀ|ਣੇ|ਨੇ)$/.test(pred.w) && isVerb(pred.w)) continue;   // ਤੁਸੀਂ ਕਰਨਾ ਹੈ: "you have to"
        if (person === '2s' && last.w === 'ਹੋ') continue;               // ਤੂੰ … ਹੋ is a regional form
        const want = COPULA[person];
        let newPred = pred.w;
        // ਅਸੀਂ / ਤੁਸੀਂ take the plural participle: ਜਾਂਦਾ → ਜਾਂਦੇ, ਰਿਹਾ → ਰਹੇ.
        if (plural(person)) {
          if (pred.w === 'ਰਿਹਾ') newPred = 'ਰਹੇ';
          else if (/ਦਾ$/.test(pred.w) && isVerb(pred.w) && known(pred.w.slice(0, -1) + 'ੇ')) newPred = pred.w.slice(0, -1) + 'ੇ';
        }
        if (last.w !== want || newPred !== pred.w) {
          add(pred.s, last.e, [newPred + ' ' + want], false, 'agree',
            `With ${subj}, write ${newPred} ${want}` + (person === '2s' ? ' (ਤੂੰ … ਹੈਂ in standard written Punjabi).' : '.'));
        }
        continue;
      }
      // (b) future: the verb itself shows the person (ਮੈਂ ਜਾਵਾਂਗਾ, ਤੁਸੀਂ ਜਾਓਗੇ).
      const fut = cl.length <= 4 && !inner.some((t) => isVerb(t.w)) && FUT.find(([e]) => last.w.endsWith(e) && last.w.length > e.length);
      if (fut && isVerb(last.w)) {
        const [e, p, gn, type] = fut;
        if (p === person) continue;
        const stem = last.w.slice(0, -e.length);
        const tail = plural(person) ? (gn === 'f' ? ['ੀਆਂ'] : ['ੇ']) : gn === 'f' ? ['ੀ'] : ['ਾ'];
        if (person === '2p' && gn === 'f') tail.push('ੇ');                     // ਤੁਸੀਂ ਜਾਓਗੇ is also used for a woman
        const cands = [];
        for (const t of FUT_TARGET[person][type]) for (const g of tail) cands.push(stem + t + g);
        const ok = cands.filter((c) => known(c));
        if (ok.length) add(last.s, last.e, ok, false, 'agree-future', `With ${subj}, the verb is ${ok[0]}.`);
      }
    }

    // 4. ਕਿ / ਕੀ.
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (t.w === 'ਕਿਉਂਕੀ') add(t.s, t.e, ['ਕਿਉਂਕਿ'], true, 'ki', 'ਕਿਉਂਕਿ ("because") ends in ਕਿ.');
    }

    // 5. A small word typed twice (ਦੀ ਦੀ). Real doubling like ਕਰਦੇ ਕਰਦੇ, ਹੌਲੀ ਹੌਲੀ, ਨਾਲ ਨਾਲ is left alone.
    for (let i = 0; i + 1 < toks.length; i++) {
      const a = toks[i], b = toks[i + 1];
      if (a.w === b.w && REPEAT_SLIP.has(a.w) && adjacent(text, a, b)) add(a.s, b.e, [a.w], false, 'repeat', `"${a.w}" is written twice.`);
    }

    // 6. Sentence ends: a question that ends in ।, and a last sentence with no end mark.
    sents.forEach((sent, k) => {
      const first = sent.toks[0];
      const isQ = QWORDS.has(first.w) && !(first.w === 'ਕੀ' && sent.toks[1] && sent.toks[1].w === 'ਪਤਾ');
      const lastW = sent.toks[sent.toks.length - 1].w;
      const endsInVerb = AUX.has(lastW) || /(ਗਾ|ਗੀ|ਗੇ|ਦਾ|ਦੀ|ਦੇ|ਾਂ|ਏ|ੋ|ਣਾ|ਨਾ)$/.test(lastW);
      if (isQ && sent.end === '।' && sent.toks.length <= 8 && endsInVerb && !sent.toks.some((t) => NARRATION.has(t.w))) add(sent.endAt, sent.endAt + 1, ['?'], false, 'question', `This is a question (it starts with ${first.w}): end it with ?`);
      if (k === sents.length - 1 && !sent.end && sent.toks.length >= 3 && opts.atEnd !== false && /[\u0A01-\u0A75]\s*$/.test(text)) {
        const at = sent.endAt;
        issues.push({ start: at, end: at, text: '', fixes: [isQ ? '?' : '।'], firm: false, rule: 'end', msg: 'End the sentence with ' + (isQ ? '?' : '।') + '.' });
      }
    });

    // 7. Punctuation and spacing (sure fixes).
    for (const m of text.matchAll(/([\u0A01-\u0A75])([ \t]+)([।?!,;])/g)) add(m.index + 1, m.index + 1 + m[2].length + 1, [m[3]], true, 'space', `No space before ${m[3]}.`);
    for (const m of text.matchAll(/([।?!,])(?=[\u0A05-\u0A39\u0A59-\u0A5E])/g)) {
      const at = m.index + 1;
      issues.push({ start: at, end: at, text: '', fixes: [' '], firm: true, rule: 'space', msg: `Leave a space after ${m[1]}.` });
    }
    for (const m of text.matchAll(/([\u0A01-\u0A75])( {2,})(?=[\u0A01-\u0A75])/g)) add(m.index + 1, m.index + 1 + m[2].length, [' '], true, 'space', 'One space between words.');
    for (const m of text.matchAll(/([\u0A01-\u0A75]+)([ \t]*)([.|])(?=\s|$)/g)) {
      const w = m[1];
      if (m[3] === '.' && !m[2] && ([...w].length <= 3 || (opts.abbr && opts.abbr.has(w)))) continue;   // ਡਾ. ਸ. ਪ੍ਰੋ. are abbreviations
      const at = m.index + w.length;
      add(at, at + m[2].length + 1, ['।'], true, 'danda', `Punjabi sentences end with । (ਡੰਡੀ), not "${m[3]}".`);
    }

    // Overlaps: keep the first issue that covers a span.
    issues.sort((x, y) => x.start - y.start || (y.firm - x.firm));
    const out = []; let upto = -1;
    for (const it of issues) { if (it.start >= upto || it.start === it.end) { out.push(it); upto = Math.max(upto, it.end); } }
    return out;
  }

  // Apply only the sure fixes (used while dictating and by "Fix all sure ones").
  function applyFixes(text, list) {
    let out = N(text);
    for (const it of [...list].sort((a, b) => b.start - a.start)) out = out.slice(0, it.start) + it.fixes[0] + out.slice(it.end);
    return out;
  }
  function fixFirm(text, opts = {}) {
    const list = check(text, Object.assign({}, opts, { atEnd: false })).filter((i) => i.firm);
    return list.length ? applyFixes(text, list) : N(text);
  }

  window.BoloGrammar = { check, fixFirm, applyFixes };
})();
