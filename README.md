# Bolo Punjabi – Free Punjabi Voice Typing & Gurmukhi Dictation (ਬੋਲੋ ਪੰਜਾਬੀ)

**Speak Punjabi, get Gurmukhi text.** Bolo Punjabi is a free Punjabi speech-to-text tool: Gurmukhi dictation in your web browser and straight into Microsoft Word, with spelling checked against **Bhai Kahan Singh Nabha's Mahan Kosh**. Also Hindi, Urdu and English voice typing. No signup; your text stays in your own browser.

ਪੰਜਾਬੀ ਬੋਲ ਕੇ ਲਿਖੋ: ਮਾਈਕ ਦਬਾਓ, ਪੰਜਾਬੀ ਬੋਲੋ, ਅਤੇ ਗੁਰਮੁਖੀ ਵਿੱਚ ਲਿਖਤ ਤਿਆਰ। ਵੈੱਬ ਉੱਤੇ ਜਾਂ ਸਿੱਧਾ Microsoft Word ਵਿੱਚ, ਭਾਈ ਕਾਨ੍ਹ ਸਿੰਘ ਨਾਭਾ ਦੇ ਮਹਾਨ ਕੋਸ਼ ਨਾਲ ਸ਼ਬਦ-ਜੋੜ ਜਾਂਚ ਸਮੇਤ।

[![Open Bolo Punjabi](assets/og-image.png)](https://gurpartapca-commits.github.io/bolo-word/)

- **Use it now (web app):** https://gurpartapca-commits.github.io/bolo-word/ (Microsoft Edge or Google Chrome)
- **Word add-in:** add [`manifest.xml`](manifest.xml) to Word on the web, Windows or Mac ([steps below](#add-it-to-word))

## 100% private

**Bolo has no server, no account and no tracking.** Your text, History and My words are saved only in your own browser. We never receive, store or see anything you say or type, and no one else can. To turn speech into text, your browser uses its own speech service (Microsoft's in Edge, Google's in Chrome), the same one its built-in voice typing uses; Bolo never gets the audio or the text.

## Features

**Punjabi voice typing**
- Live Punjabi speech to Gurmukhi (Unicode) text; grey text shows what it's still hearing.
- Spoken punctuation: say ਡੰਡੀ (।), ਕੌਮਾ (,), ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ (?), ਨਵੀਂ ਲਾਈਨ; punctuation buttons; undo last phrase (Ctrl+Shift+Z).
- Optional Gurmukhi numerals (੧੨੩), speaking-pace setting, English filler-word removal, English accent choice.
- Hindi (Devanagari), Urdu (Nastaliq/Shahmukhi) and English dictation as well.

**Punjabi spell check you can trust**
- Based on **Bhai Kahan Singh Nabha's Mahan Kosh** (76,237 words), plus about 39,000 more, about 115,000 distinct words in all:
  - modern everyday Punjabi, and spoken and regional forms (Majhi, Doabi, Malwai: ਥੋਡਾ, ਸੀਗਾ, ਬਾਹਲਾ…)
  - Gurbani (Sri Guru Granth Sahib Ji), Vaaran Bhai Gurdas Ji and Ardaas
  - Punjabi literature: Waris Shah's *Heer*, Bulleh Shah, Shah Hussain, Sultan Bahu, Hashim Shah, Qadir Yar, Damodar, Bhai Vir Singh, Dhani Ram Chatrik, Prof. Puran Singh, Charan Singh Shaheed, Babu Firoz Din Sharaf, and Shiv Kumar Batalvi's vocabulary
- **My words:** your own names and words are never flagged, and are shared between the web page and the Word panel.

**Fixes what speech services get wrong in Punjabi**
- Puts back dropped tone letters ਘ ਝ ਢ ਧ ਭ while you speak (ਹੰਜੂਆਂ → ਹੰਝੂਆਂ, ਦਰਮ → ਧਰਮ).
- Puts back the silent ਹ, ੍ਹ and ੱ that carry tone (ਕੈਣਾ → ਕਹਿਣਾ, ਰੈਂਦਾ → ਰਹਿੰਦਾ, ਵੌਟੀ → ਵਹੁਟੀ, ਮਜ → ਮੱਝ), following the spelling rules in Harjeet Singh Gill and H. A. Gleason's *A Reference Grammar of Punjabi* (Punjabi University, Patiala).
- Accepts every regular form of a known word — verb tenses, participles, plurals, oblique and vocative forms (ਲਿਖਦੀਆਂ, ਸੁਣਨਗੇ, ਕਮਾਏਗਾ, ਕਹਿੰਦੋਂ, ਕੁਰਸੀਓਂ), causatives (ਕਰਵਾਉਣਾ) and common irregular forms (ਕੀਤਾ, ਗਿਆ, ਦਿੱਤਾ) — following the word patterns of the Punjabi morphological generator by the Advanced Centre for Technical Development of Punjabi Language, Literature & Culture, Punjabi University, Patiala, used with their permission. Endings follow standard spelling (ਨ after ਰ ਣ ੜ, otherwise ਣ), so slips like ਕਰਣਗੇ are still flagged.
- **Punjabi grammar check** (the **Grammar** button, web page and Word panel), run entirely in the browser. Sure slips are fixed while you speak (ਮੈਂ ਨੂੰ → ਮੈਨੂੰ, ਤੁਸੀਂ ਦਾ → ਤੁਹਾਡਾ, ਮੈਂ ਨੇ → ਮੈਂ, spacing around ।, । instead of "."), and Undo restores what you said. Suggestions you accept or ignore: verb agreement with ਮੈਂ / ਅਸੀਂ / ਤੂੰ / ਤੁਸੀਂ (ਮੈਂ ਜਾਂਦਾ ਹੈ → ਹਾਂ, ਅਸੀਂ ਆਵਾਂਗਾ → ਆਵਾਂਗੇ), nouns before postpositions (ਮੁੰਡਾ ਨੂੰ → ਮੁੰਡੇ ਨੂੰ, ਜਾਣਾ ਲਈ → ਜਾਣ ਲਈ), ਉਹ ਨੂੰ → ਉਸ / ਉਨ੍ਹਾਂ ਨੂੰ, repeated words, ? or । at the end of a sentence, and gender agreement (ਮੇਰਾ ਭੈਣ → ਮੇਰੀ ਭੈਣ, ਚੰਗਾ ਕੁੜੀ → ਚੰਗੀ ਕੁੜੀ, ਕੁੜੀ ਜਾਂਦਾ ਹੈ → ਜਾਂਦੀ ਹੈ) using the genders of 1,650 everyday nouns from Punjabi University, Patiala's morphological analyser (used with permission). Tested on 38,000 sentences of real Punjabi writing: about one suggestion per 1,000 correct sentences.
- Converts text typed in old Punjabi fonts (AnmolLipi, GurbaniAkhar, Joy, Asees, Satluj, AnandpurSahib, SONY) to standard Unicode Gurmukhi as you paste it, and puts right ਿ that comes out before its letter when copying from a PDF (ਿਕਸਾਨ → ਕਿਸਾਨ). Undo keeps the original. The converter is [`@atthebunga/gurmukhi-legacy`](https://github.com/thehimmat/gurmukhi-input) (MIT).
- **More tools** opens Punjabi University, Patiala's free grammar checker, Gurmukhi–Shahmukhi transliterator and Punjabi–English dictionary with your text copied, ready to paste. Nothing is sent unless you paste it there.
- Accepts regular forms of known words from the same grammar's word-form tables (ਸਮਝਾਂਗੇ, ਸੰਭਾਲਦੀਆਂ, ਪੁੱਛਾਂਗੀਆਂ…), about 10,000 more correct words, while slips like ਜਾਦੀ (for ਜਾਂਦੀ) are still flagged.
- Suggests the correct tippi or bindi (ਮੈੰ → ਮੈਂ, ਮੁਂਡਾ → ਮੁੰਡਾ).
- Treats both ways of typing ਸ਼ ਖ਼ ਗ਼ ਜ਼ ਫ਼ ਲ਼ as the same letter.
- Gives Gurmukhi spellings for English words spoken in Punjabi (phone → ਫ਼ੋਨ, time → ਟਾਈਮ / ਸਮਾਂ).

**Your work, your way**
- Edit, copy, print, or download a real Word (.docx) file.
- History of dictations, backup and restore; opens without internet once visited (speech itself needs internet).
- 15 Gurmukhi fonts: Noto Sans/Serif Gurmukhi, Mukta Mahee, Anek Gurmukhi, Hind Jalandhar, Google Sans, Sant Lipi, Tiro Gurmukhi, Raavi, AnmolUni, and fun ones (Baloo Paaji 2, Braah One, BhuTuka Expanded One, Langar, Dasa), each with a "Get this font for Word" link.
- "Test my setup" checks your browser, microphone and speech service in one click.

**Microsoft Word add-in**
- Types Gurmukhi straight into your document in Word on the web and Word for Windows (via a linked Edge tab), with live or draft mode.
- Spell-checks the whole document or a selection against the same word lists.

**For AI agents:** the web page registers [WebMCP](https://developer.chrome.com/docs/ai/webmcp) tools (`check_punjabi_spelling`, `fix_punjabi_spelling`, `get_bolo_text`, `set_bolo_text`, `set_bolo_language`), and publishes [`llms.txt`](llms.txt), an [agent skill](agent-skill.md) and an [ARD manifest](ard.json).

*Keywords: Punjabi voice typing, private Punjabi dictation, Gurmukhi dictation, Punjabi dictation, Gurmukhi typing, Punjabi speech to text, voice to Gurmukhi, Punjabi typing online, Punjabi Word add-in, ਪੰਜਾਬੀ ਵੌਇਸ ਟਾਈਪਿੰਗ, ਬੋਲ ਕੇ ਲਿਖੋ, ਪੰਜਾਬੀ ਟਾਈਪਿੰਗ, Mahan Kosh spell check, Hindi voice typing, Urdu voice typing.*

## How updates go live

Every change is tested automatically before anyone sees it:

1. A change is proposed as a **pull request**. GitHub runs the automatic checks: 65 tests that dictate Punjabi, use the Word panel inside a pretend Word document, link the Word app to the browser, download a Word file, and more.
2. If a check fails, the pull request shows a red ✕ and the live site stays as it is.
3. When the checks pass and the pull request is merged, GitHub publishes the site. Every page is stamped with its version and the commit (for example `2.8+abc1234`), so browsers and Word fetch the new files instead of old copies, and the web page shows a "new version ready" notice.
4. The first time a version goes out, it's recorded under **Releases**, so any earlier version can be brought back.

One-time setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Changing the version

The version lives in `package.json` (`3.8.0` is shown as **3.8**). When it changes, change it in the pages too: `data-bolo-version` and `?v=` in `index.html`, `taskpane.html` and `listen.html`, and the visible version text. The build refuses to publish if any of them disagree.

## Files

| File | What it is |
|---|---|
| `index.html` | The web page |
| `pa/index.html` | The same introduction in Punjabi, for people who search in Gurmukhi |
| `anmollipi-to-unicode.html`, `punjabi-spell-check.html`, `punjabi-grammar-check.html`, `punjabi-voice-typing-in-word.html` | A page for each tool, so each can be found in search on its own (the old-font converter works on that page too) |
| `about.html`, `privacy.html`, `changelog.html`, `site.css` | Who makes Bolo and its sources, the full privacy notice, and every release (add each new version to `changelog.html`) |
| `taskpane.html` | The panel inside Word |
| `listen.html` | The small listening window (Word in the browser) and the linked browser tab (Word app) |
| `bridge.js` | Links the Word app to a browser tab for speech (handshake via ntfy.sh, encrypted) |
| `mahan-kosh-words.js` | Word list from Bhai Kahan Singh Nabha's Mahan Kosh |
| `punjabi-common-words.js` | Modern everyday Punjabi words (includes the aspell-pa list, GPL-2.0-or-later) |
| `literary-words.js` | Accepted words from Punjabi literature, single words only: Shiv Kumar Batalvi's *Sampooran Kav Sangreh* (2,512) and Waris Shah's *Heer* (2,766 more) |
| `classical-words.js` | Accepted words from Sri Guru Granth Sahib Ji, Vaaran Bhai Gurdas Ji and Ardaas (text from the [Shabad OS database](https://github.com/shabados/database), CC BY-SA 4.0), and public-domain poets: Qadir Yar, Muqbil, Najabat, Bulleh Shah, Shah Hussain, Sultan Bahu, Hashim Shah, Bhai Vir Singh, Dhani Ram Chatrik, Prof. Puran Singh, Charan Singh Shaheed and others |
| `assets/fonts/` | Two free Gurmukhi fonts served from this site, with a .ttf to install for Word: Sant Lipi (Shabad OS) and Dasa (Typeoff), both SIL Open Font License; licences included. Other fonts load from Google Fonts. |
| `gurmukhi-rules.js` | Spelling rules shared by the page and the panel: both ways of typing ਸ਼ ਖ਼ ਗ਼ ਜ਼ ਫ਼ ਲ਼ count as one, tippi/bindi suggestions, Gurmukhi spellings for English words, spoken and regional forms (ਥੋਡਾ, ਸੀਗਾ, ਬਾਹਲਾ…) |
| `sw.js` | Lets the web page and the dictionary open without internet (always fetches the newest version when online) |
| `manifest.xml`, `commands.html`, `assets/` | What Word needs to load the add-in |
| `google63005edf68a463dc.html` | Proves to Google Search Console that this site is ours. Don't delete it. |
| `ard.json`, `agent-skill.md` | Let AI agents and agent registries find Bolo and its WebMCP tools |
| `sitemap.xml`, `llms.txt`, `site.webmanifest`, `assets/og-image.png` | For search engines, AI assistants, installing the web page as an app, and link previews |
| `tests/`, `playwright.config.js`, `scripts/` | Automatic checks and the publishing build (not published) |

## Add it to Word

**Word in the browser (speech works here):** open a document at office.com in Edge, then **Home → Add-ins → More Add-ins → My Add-ins → Upload My Add-in** and choose `manifest.xml`. The first time you press the mic, allow the microphone; if Word blocks it, use **Use a listening window**.

**Word app on Windows:** put `manifest.xml` in a shared folder, add that folder's network path (starting `\\`) under **File → Options → Trust Center → Trust Center Settings → Trusted Add-in Catalogs**, tick *Show in Menu*, restart Word, then **Home → Add-ins → More Add-ins → Shared Folder**. The Word app has no speech service of its own, so pressing the mic opens Bolo in your browser (use Edge), which listens and sends the words into Word.

**Word on Mac:** copy `manifest.xml` into `~/Library/Containers/com.microsoft.Word/Data/Documents/wef/` (create `wef` if needed) and restart Word.

## Using it

- Click in the document where the text should go, then press the mic (or Ctrl+M while the panel is focused).
- Grey text is what it's still hearing; finished phrases go into the document.
- Say the punctuation (ਡੰਡੀ → ।, ਕੌਮਾ → , , ਨਵੀਂ ਲਾਈਨ → new line) or use the punctuation buttons.
- **Raavi** and **Nirmala UI** come with Windows; other Gurmukhi fonts must be installed on the computer to show in Word (use **Get this font for Word** on the web page).

## Licence

Bolo Punjabi's code is open source under the [MIT licence](LICENSE). The word lists, fonts and the old-font converter come from other sources and keep their own terms, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Punjabi University, Patiala's data is used with the university's permission.

## Run the checks on your own computer

```bash
npm install
npx playwright install chromium
npm test
```
