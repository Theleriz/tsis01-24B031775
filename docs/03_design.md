# T3. Software design

Version: 0.4 (visual polish pass and hero globe)
Date: 2026-12-06
Inputs: [01_requirements.md](01_requirements.md), [02_content_privacy.md](02_content_privacy.md)

Diagrams (editable Mermaid sources in [`diagrams/`](diagrams/)):

| File | Kind | Shows |
|---|---|---|
| [`sitemap.mmd`](diagrams/sitemap.mmd) | Sitemap | Pages, content blocks and external links |
| [`wireframes.md`](diagrams/wireframes.md) | Low-fidelity wireframes | Desktop (≥ 900 px) and mobile (375 px) layouts |
| [`sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd) | UML sequence | Page load, language choice and switching |
| [`sequence-contact-form.mmd`](diagrams/sequence-contact-form.mmd) | UML sequence | Contact form validation and hand-off to the e-mail client |
| [`component.mmd`](diagrams/component.mmd) | Component diagram | Files and modules in the browser and on the hosting |

## 1. Architecture

A **static website**: HTML, CSS and plain JavaScript files uploaded unchanged to `htdocs` on InfinityFree. There is no server-side code, no database and no build step; what is in `src/` is exactly what is deployed.

```
src/                      → uploaded to htdocs/
  index.html              single page with all eight content blocks (English text inline)
  404.html                trilingual "not found" page
  .htaccess               HTTPS redirect, 404 page, security headers
  css/style.css           all styles (custom properties, mobile-first)
  js/i18n.js              language switching module
  js/main.js              mobile menu, contact form, scroll animations
  js/globe.js             decorative dotted globe in the hero (canvas)
  locales/kk.js           Kazakh dictionary
  locales/ru.js           Russian dictionary
```

Runtime behaviour:
1. The browser loads `index.html` over HTTPS. The page is complete and readable in English even before (or without) JavaScript.
2. `locales/kk.js` and `locales/ru.js` register their dictionaries; `i18n.js` chooses the language (saved choice → browser language → English) and applies it.
3. `main.js` wires the mobile menu, the contact form and the reveal animations.

## 2. Page and component structure

One page, `index.html`, made of semantic landmarks:

| Region | Element | Contents | Marker |
|---|---|---|---|
| Skip link | `<a href="#main">` | "Skip to content" (translated) | — |
| Header | `<header>` | Name, `<nav>` with links to the blocks, language switcher, menu button (mobile) | `data-testid="lang-kk/ru/en"`, `data-testid="menu"` |
| Main | `<main id="main">` | Eight `<section>` blocks: `<h1>` (my name) in `intro`, an `<h2>` in every other block | `data-section="intro" … "privacy"` |
| Footer | `<footer>` | Name, year, link to the privacy block | — |

Content blocks, in page order: **intro → education → subjects → activities → projects → plans → contact → privacy** (FR-04…FR-11).

Reusable UI parts (styled once in CSS, used many times): `.card` (subject, project), `.tags` (list of technology labels), `.timeline` (education), `.btn` (buttons, language buttons), `.field` (form field with error message).

## 3. Navigation

- Desktop: a horizontal menu in a sticky header; every block is one click away (NFR-02).
- Mobile (< 900 px): the menu collapses behind a button `data-testid="menu"` with `aria-expanded` and `aria-controls`; the language buttons stay visible in the header so that switching language is always one tap (AC-04).
- Links are in-page anchors (`#education` …), so the browser Back button and shared links work; `scroll-margin-top` keeps headings visible below the sticky header.
- Opening the menu moves focus to its first link (the button follows `<nav>` in the source, R-02). The menu closes after a link is chosen (focus follows the link to its block) or when Escape is pressed (focus returns to the menu button).
- When the menu is taller than the screen (phone in landscape, 200 % zoom), it scrolls inside itself (R-01).
- The header can wrap to two lines on narrow desktops in KK and RU; `main.js` measures it and stores the height in `--header-offset`, which `scroll-margin-top` and the menu height use (R-05).
- External links (GitHub repositories) open in a new tab with `rel="noopener noreferrer"` (AC-08).

## 4. Language-switching mechanism

- Every translatable element carries a key: `data-i18n="education.title"`. Attributes use `data-i18n-attr="aria-label:lang.group"` (several pairs are separated by `;`). The `<title>` and `<meta name="description">` have keys too.
- **English** is written directly in `index.html` (single source for English, and the no-JS / failure fallback, FR-13). On start, `i18n.js` reads the English strings from the DOM once and keeps them as the `en` dictionary.
- **Kazakh and Russian** live in `locales/kk.js` and `locales/ru.js` as plain key → text objects.
- `setLanguage(lang)`:
  1. If the dictionary is missing, stay in English and do nothing else (graceful failure, AC-16).
  2. Replace text with `textContent` — never `innerHTML` — so dictionary text cannot inject markup (NFR-05).
  3. Set `<html lang>` to `kk`, `ru` or `en`, update `<title>` and the meta description (FR-02).
  4. Mark the active button with `aria-pressed="true"`.
  5. Save the choice in `localStorage` under the key `lang` (FR-03).
- Initial language: saved value → first of `navigator.languages` that is kk / ru / en → English.
- Switching does not reload or scroll the page, so the visitor stays on the same block (NFR-02).
- A small check script (written in T6) compares the keys in `index.html` with both dictionaries so that no string is left untranslated (AC-02).

## 5. Storage approach

| Data | Where | Why |
|---|---|---|
| Site content | Static files in `htdocs` (EN in HTML, KK/RU in dictionary files) | No database needed; content is versioned in Git. |
| Language preference | Browser `localStorage`, key `lang`, values `kk`/`ru`/`en` | Remembers the choice without cookies or a server; contains no personal data. |
| Contact messages | Not stored anywhere | The form only opens the visitor's own e-mail client (`mailto:` built by `main.js`). The form has no `action`, and its button is enabled only by JavaScript, so without JavaScript nothing is submitted to the server; the e-mail link next to the form is the fallback (R-04). |
| Source backup | Public GitHub repository + local copy | Recovery if hosting fails (T6 dependability). |

## 6. Hosting configuration

`src/.htaccess` (Apache on InfinityFree):
- redirect every `http://` request to `https://` (NFR-05);
- `ErrorDocument 404 /404.html` (AC-17);
- security headers where the host allows them: `Content-Security-Policy` (only own scripts, styles and images; `connect-src 'none'`, `form-action 'none'`), `Strict-Transport-Security: max-age=86400` (R-06), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`;
- all pages declare `<meta charset="utf-8">` and are saved as UTF-8 (NFR-09).

Hosting limitation to verify after deployment: InfinityFree's free plan uses its own anti-bot check, which may set a technical cookie on the visitor's first request. The site's own code sets no cookies; if the hosting cookie is present it is disclosed in the privacy block and in `04_Demo.txt`.

## 7. Visual design

- Restrained, typographic, content first — informed by the course references (concise identity, simple grouping, clear links) but with an original layout.
- Light background, dark text, one accent colour; every text/background pair at least 4.5:1 contrast (NFR-03).
- System font stack — no downloaded fonts.
- Mobile-first CSS with one breakpoint at 900 px; flexible grids so that longer Kazakh and Russian words wrap instead of overflowing (NFR-01).
- Subtle fade-in of blocks on scroll; content is visible by default and animation is added only by JavaScript and switched off under `prefers-reduced-motion`.

### 7.1 Visual polish pass (v0.3, CSS only)

After the launch I asked the assistant to remove typical "AI template" patterns from the design (`ai/exchange-09.md`). Only `css/style.css` changed (plus the `?v=4` version strings); no text, markup or behaviour changed.

- **One accent, used for meaning.** Teal now marks only the primary button, the chosen language, the current place of study and the project in progress. Timeline labels, list bullets, status labels and the eyebrow use the neutral ramp (`--muted`, `--faint`, `--raised`).
- **Type.** Headings at weight 500 (the name at 600) instead of 700; hierarchy comes from size. The uppercase, letter-spaced eyebrow is now plain sentence case in the muted colour.
- **Shapes.** Buttons and fields use a 10 px control radius instead of full pills; the project status is a small dot and text instead of a pill badge.
- **Subjects** are a numbered, ruled list (CSS counter, `01`…`06`) instead of six identical cards with shadows. Projects remain cards and are the one detailed block.
- **Signature.** The KK · RU · EN buttons are styled as small monospace keys.
- **Rhythm and motion.** Spacing values moved to a 4 px grid (0.25 rem steps); one easing curve `cubic-bezier(0.22, 1, 0.36, 1)` for hovers and the reveal, which now rises 8 px instead of 14 px. Transitions name their properties (no `all`).
- **Bug fixed on the way:** on screens ≥ 640 px the 404 page had no top padding, because `.container` in the media query overrode `.not-found` (D-09).

### 7.2 Hero globe (v0.4)

The empty right side of the hero (noted in the polish pass) now holds a dotted globe drawn on a `<canvas>` by `js/globe.js` (`ai/exchange-10.md`). The one teal marker is on Almaty, where KBTU is; it connects the page to the plan of an international career without inventing facts.

- **Why not the React component.** The suggested "cobe" Globe component needs React, TypeScript, Tailwind, npm and a build step, which D-03 and AGENTS.md rule out. The idea was rebuilt in plain ES5 with no dependency and no external request, so the CSP is unchanged.
- **Drawing.** About 2,000 land dots out of a 7,000-point Fibonacci lattice, a hairline edge and no fill, dots fainter towards the edge. The view is tilted 24° north and centred on Kazakhstan; it sways ±28° over 26 s so Almaty never turns away.
- **Accessibility and cost.** The canvas is decorative (`aria-hidden="true"`) and carries no text, so no translation keys are needed. It is hidden until the script runs (no empty box without JavaScript). Under `prefers-reduced-motion` one static frame is drawn; the animation pauses when the globe is off screen or the tab is hidden.
- **Layout: background layer.** At my request the globe is a background effect, not a separate picture: it is positioned behind the intro content (`z-index: 0`, no pointer events), rises from the bottom edge of the intro, which clips it (`overflow: hidden`), and fades out with a mask. On screens ≥ 900 px it is 34 rem wide on the right at 75 % opacity; on smaller screens 26 rem, centred under the buttons at 55 % opacity, and the intro gets extra bottom padding only when the script has run (`.js-globe`).

## 8. Design decisions and trade-offs

| ID | Decision | Alternatives considered | Why this one | Trade-off accepted |
|---|---|---|---|---|
| D-01 | **One page with anchor navigation** (+ separate 404 page) | Several pages (Home, Education, Projects …) | The language switcher is automatically on "every main page"; the language persists without page loads; fewer files to test and translate; fits the short amount of content. | Longer single page; less granular page titles and URLs; all content loads at once (acceptable — the page is small). |
| D-02 | **English inline in HTML, Kazakh and Russian in JS dictionary files** | (a) Three separate HTML copies (`/kk/`, `/ru/`, `/en/`); (b) JSON files loaded with `fetch` | Content is separated from markup; one structure for three languages; English shows even if scripts fail; script files load from the same origin without `fetch`, so there is no extra failure mode on the free host and local testing works from the file system. | Without JavaScript only English is available; Kazakh and Russian text is not in the HTML that search engines see first; English is edited in HTML while the other two are edited in dictionaries. |
| D-03 | **Hand-written CSS, no framework, no CDN, system fonts** | Bootstrap / Tailwind from a CDN; Google Fonts | No third-party requests (privacy, NFR-04), no license or dependency to manage, small page weight (NFR-06), full control of the layout. | More CSS to write by hand; less distinctive typography. |
| D-04 | **Contact form that opens the visitor's e-mail client** | PHP `mail()` on the host; third-party form service (Formspree) | No server code, no stored data, no third party processing visitors' messages (NFR-04); still gives a real form with validation in three languages (FR-10). | Visitors without a configured e-mail client cannot send directly — the address is shown as text for copying; the e-mail address is visible in the page. |
| D-05 | **Static site, no authentication** | PHP sessions + MySQL login with a private area | Nothing private needs protecting; removes a whole class of security risks; fits the deadline. | No private content (photos etc.) can be shown — accepted, they are omitted (T2). |

## 9. Reuse and licenses

- No third-party code, CSS framework, font or icon set is used. Icons, if any, are simple inline SVGs drawn for this site (own work).
- The hero globe (`js/globe.js`) is own code written for this site. It imitates the idea of the React/WebGL "cobe" globe component, but no code from it is used. The land mask comes from coarse continent outlines drawn by hand for this site and rasterised to 2° cells; it is deliberately approximate.
- Built-in browser features are reused instead of libraries: `maxlength` on the form fields (the checks themselves are a small script with translated messages, because the form uses `novalidate`), `IntersectionObserver` (animations), `localStorage`.
- AI-generated code is reviewed and owned by me; the AI tool and model are recorded in `ai/`.
- `LICENSES.md` lists every external item; at present it records that no third-party assets are used and that the project repositories are linked, not copied.

## 10. Traceability to requirements

| Requirement | Design element |
|---|---|
| FR-01, FR-02, FR-03 | §4 language switching, `i18n.js`, `locales/` |
| FR-04 … FR-11 | §2 eight `data-section` blocks |
| FR-10 | D-04, `main.js` contact form, sequence-contact-form |
| FR-12 | §3 navigation, mobile menu |
| FR-13 | §4 step 1 (English fallback), §6 `404.html` |
| NFR-01 | §7 mobile-first CSS, 900 px breakpoint |
| NFR-03 | §2 landmarks and skip link, §3 ARIA menu, §7 contrast and reduced motion |
| NFR-04, NFR-05 | §5 storage, §6 `.htaccess`, D-03, D-04, `textContent` only |
| NFR-06 | D-03, no external requests |
| NFR-07 | §1 file structure, §4 separation of content |
| NFR-09 | §6 UTF-8 |

## 11. Change log

| Date | Version | Change |
|---|---|---|
| 2026-12-06 | 0.1 | Architecture, structure, navigation, language switching, storage, hosting configuration, five design decisions and diagrams drafted with an AI assistant (Claude Code). Requirements AC-12 and AC-15 refined as a result (see 01_requirements.md change log). |
| 2026-12-06 | 0.2 | Brought in line with the code after the agentic review (`docs/05_ai_review.md`, R-12): intro uses `<h1>`, `.tags` class, form checks by script, example key, menu focus. Added the menu scroll (R-01), focus on opening (R-02), measured header offset (R-05), form without `action` (R-04) and the HSTS/CSP changes (R-06). |
| 2026-12-06 | 0.3 | Visual polish pass (§7.1): accent only where it means something, weights 500, no uppercase labels or pills, subjects as a numbered list, language keys, 4 px spacing grid, one easing curve; 404 padding fix (D-09). CSS only. |
| 2026-12-06 | 0.4 | Hero globe (§7.2): `js/globe.js` draws a dotted Earth with a marker on Almaty, as a background layer of the intro that rises from its bottom edge. |
