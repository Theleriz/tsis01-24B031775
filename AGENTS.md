# AGENTS.md — instructions for AI coding agents

This repository is a graded individual study project (TSIS #01, Software Engineering, KBTU). The owner, Zhanat Rishat, is responsible for every line. Read this file before changing anything.

## Scope

- A static, single-page personal website in Kazakh (`kk`), Russian (`ru`) and English (`en`) in `src/`, plus engineering documentation in `docs/`, `ai/` and `submission/`.
- Out of scope: authentication, server-side code (PHP), databases, analytics, trackers, CSS/JS frameworks, CDNs, web fonts, storing form data.
- Hosting: InfinityFree free plan; `src/` is uploaded to `htdocs` as-is (no build step).

## Commands

```
python -m http.server 8137 --directory src    # run locally → http://localhost:8137
python tests/check_site.py                      # automated checks, must report 0 failures
node --check src/js/i18n.js                     # optional syntax check
node --check src/js/main.js
node --check src/js/globe.js
```

## Repository map

| Path | Purpose |
|---|---|
| `src/index.html` | The page. English text is inline and is the source of truth for English. |
| `src/locales/kk.js`, `src/locales/ru.js` | Kazakh and Russian dictionaries (`'key': 'text'`). |
| `src/js/i18n.js` | Language switching; reads English from the DOM, applies dictionaries. |
| `src/js/main.js` | Mobile menu, contact form validation and `mailto:` hand-off, reveal animation. |
| `src/js/globe.js` | Decorative dotted globe in the hero (canvas, own code, hand-drawn land mask), marker on Almaty. |
| `src/css/style.css` | All styles, mobile-first, one breakpoint at 900 px. |
| `src/404.html`, `src/.htaccess` | Not-found page; HTTPS redirect and headers. |
| `docs/requirements.csv` | FR / NFR / US / AC with stable IDs. |
| `docs/tests.csv` | Test cases mapped to AC IDs. |
| `ai/exchange-NN.md` | Recorded AI exchanges. |

## Conventions

- **Every visible string is translatable.** Add `data-i18n="block.key"` (or `data-i18n-attr="attr:block.key"`) in `index.html` with the English text, and add the same key to **both** `kk.js` and `ru.js`. `tests/check_site.py` fails on missing or unused keys.
- Put `data-i18n` only on leaf elements; `textContent` replaces all children.
- Insert text with `textContent` / `setAttribute` only — never `innerHTML` with dictionary or user data.
- Keep the markers required by the course checker unchanged:
  - `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on the language buttons, `data-testid="menu"` on the mobile menu button;
  - `data-section` = `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy` (exactly once each);
  - `<html lang>` must change to `kk` / `ru` / `en`;
  - `<meta charset="utf-8">`, viewport meta, meaningful `<title>`, `alt` on every `<img>`.
- No inline `<script>` or `style=""` attributes (the Content-Security-Policy allows only same-origin files).
- Only `https://` external links; external links get `target="_blank" rel="noopener noreferrer"` and the translated "(opens in a new tab)" hint.
- Asset links in `index.html` and `404.html` carry a version string (`css/style.css?v=3`). Raise the number for every asset when any CSS or JS file changes, so that browsers do not combine a new page with an old cached script.
- All files UTF-8 without BOM. Plain ES5-compatible JavaScript in IIFEs; no dependencies.
- CSS: use the custom properties in `:root`; keep text contrast at least 4.5:1; no fixed widths that can exceed 320 px.
- Commit messages: short imperative English, prefixed with the task, e.g. `T5: add Kazakh validation messages`.

## Content and privacy rules

- **Never invent facts** (subjects, achievements, projects, skills, dates). All personal facts come from the owner and are listed in `docs/02_content_privacy.md`.
- Never add: phone number, home address, grades, ID numbers, documents, private photos, names of other people.
- TaskBoot and OpenCapClone have no license file: do not call them "open source".
- Never commit passwords, API keys, tokens, FTP or hosting credentials.

## Acceptance criteria

A change is done when:
1. `python tests/check_site.py` reports 0 failures;
2. the affected acceptance criteria in `docs/requirements.csv` (AC-01…AC-17) still hold when checked in a browser in all three languages, on a 375 px and a desktop viewport;
3. there are no console errors and no horizontal scrolling at 375 px;
4. documentation (`docs/`) is updated if behaviour or design changed.
