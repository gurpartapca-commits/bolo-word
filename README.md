# Bolo Punjabi

Speak Punjabi and get Gurmukhi text: on a web page, or typed straight into Microsoft Word. Also Hindi, Urdu and English.

- **Web page:** https://gurpartapca-commits.github.io/bolo-word/
- **Word add-in:** add [`manifest.xml`](manifest.xml) to Word (steps below)

Spelling is checked against Bhai Kahan Singh Nabha's Mahan Kosh (76,237 words), plus modern everyday and spoken words, words from Punjabi literature (Batalvi, Heer Waris Shah), Gurbani, Vaaran Bhai Gurdas and classical poets, and your own words: about 115,000 distinct words in all. A word counts as correct if it's in any of them. Your own words (My words) are shared between the web page and the Word panel on the same computer.

## How updates go live

Every change is tested automatically before anyone sees it:

1. A change is proposed as a **pull request**. GitHub runs the automatic checks: 55 tests that dictate Punjabi, use the Word panel inside a pretend Word document, link the Word app to the browser, download a Word file, and more.
2. If a check fails, the pull request shows a red ✕ and the live site stays as it is.
3. When the checks pass and the pull request is merged, GitHub publishes the site. Every page is stamped with its version and the commit (for example `2.8+abc1234`), so browsers and Word fetch the new files instead of old copies, and the web page shows a "new version ready" notice.
4. The first time a version goes out, it's recorded under **Releases**, so any earlier version can be brought back.

One-time setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Changing the version

The version lives in `package.json` (`2.9.0` is shown as **2.9**). When it changes, change it in the pages too: `data-bolo-version` and `?v=` in `index.html`, `taskpane.html` and `listen.html`, and the visible version text. The build refuses to publish if any of them disagree.

## Files

| File | What it is |
|---|---|
| `index.html` | The web page |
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
| `tests/`, `playwright.config.js`, `scripts/` | Automatic checks and the publishing build (not published) |

## Add it to Word

**Word in the browser (speech works here):** open a document at office.com in Edge, then **Home → Add-ins → More Add-ins → My Add-ins → Upload My Add-in** and choose `manifest.xml`. The first time you press the mic, allow the microphone; if Word blocks it, use **Use a listening window**.

**Word app on Windows:** put `manifest.xml` in a shared folder, add that folder's network path (starting `\\`) under **File → Options → Trust Center → Trust Center Settings → Trusted Add-in Catalogs**, tick *Show in Menu*, restart Word, then **Home → Add-ins → More Add-ins → Shared Folder**. The Word app has no speech service of its own, so pressing the mic opens Bolo in your browser (use Edge), which listens and sends the words into Word.

**Word on Mac:** copy `manifest.xml` into `~/Library/Containers/com.microsoft.Word/Data/Documents/wef/` (create `wef` if needed) and restart Word.

## Using it

- Click in the document where the text should go, then press the mic (or Ctrl+M while the panel is focused).
- Grey text is what it's still hearing; finished phrases go into the document.
- Say the punctuation (ਡੰਡੀ → ।, ਕੌਮਾ → , , ਨਵੀਂ ਲਾਈਨ → new line) or use the punctuation buttons.
- **Raavi** and **Nirmala UI** come with Windows; web fonts like Noto Sans Gurmukhi must be installed on the computer to show in Word.

## Run the checks on your own computer

```bash
npm install
npx playwright install chromium
npm test
```
