---
name: bolo-punjabi
description: Punjabi voice typing and Gurmukhi spell checking with Bolo Punjabi. Use when someone wants to dictate Punjabi, check or correct Punjabi (Gurmukhi) spelling, or prepare Gurmukhi text for Microsoft Word.
---

# Bolo Punjabi — Punjabi voice typing and Gurmukhi spelling

Bolo Punjabi (ਬੋਲੋ ਪੰਜਾਬੀ) is a free web page that turns spoken Punjabi into Gurmukhi text and checks spelling against Bhai Kahan Singh Nabha's Mahan Kosh plus about 39,000 more Punjabi words (modern and spoken Punjabi, Gurbani, Vaaran Bhai Gurdas Ji, Waris Shah, Bulleh Shah, Bhai Vir Singh, Shiv Kumar Batalvi and others).

Open: https://gurpartapca-commits.github.io/bolo-word/

## Tools the page registers (WebMCP, `document.modelContext`)

| Tool | What it does | Changes the page? |
|---|---|---|
| `check_punjabi_spelling` `{ text }` | Lists unknown words with suggested corrections | No |
| `check_punjabi_grammar` `{ text }` | Lists grammar issues (pronoun forms, verb agreement, nouns before postpositions, repeated words, ਡੰਡੀ and spacing) with fixes, each marked certain or not | No |
| `fix_punjabi_spelling` `{ text }` | Returns corrected text: restores dropped tone letters (ਹੰਜੂਆਂ → ਹੰਝੂਆਂ), fixes tippi/bindi and one-letter slips when exactly one known word fits, normalises ਸ਼ ਖ਼ ਗ਼ ਜ਼ ਫ਼ ਲ਼ | No |
| `get_bolo_text` | Reads the writing sheet and the language | No |
| `set_bolo_text` `{ text, mode }` | Puts text in the sheet (`replace` or `append`) | Yes |
| `set_bolo_language` `{ language }` | `pa`, `hi`, `ur` or `en-IN` | Yes |

Dictation itself needs the person to press the microphone button: browsers only allow the microphone after a person's own click.

## Good to know

- Everything stays in the person's browser. Bolo has no server, no account and no tracking.
- Speech recognition is done by the browser's own speech service (Microsoft Edge or Google Chrome).
- For Microsoft Word, the person can add Bolo's free Word add-in: https://github.com/gurpartapca-commits/bolo-word#add-it-to-word
