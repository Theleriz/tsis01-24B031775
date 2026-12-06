# T7. Agentic code review

| Item | Value |
|---|---|
| Date | 2026-12-06 |
| Reviewer | A separate reviewer agent (Claude Code general-purpose subagent, read-only). It did not write the code under review in its own context. |
| Scope | All files in `src/`, checked against `docs/requirements.csv`, `docs/03_design.md`, WCAG 2.1 AA and `AGENTS.md` |
| Prompt and full report | [`ai/exchange-06.md`](../ai/exchange-06.md) |
| Status | **Draft.** The decisions below are proposals; I confirm each before the refactoring step (`ai/exchange-07.md`). |

Every finding was checked again in the code, and in the browser where behaviour was involved, before a decision was proposed. "Verified" in the Evidence column means that check was done; the commit with the fix is added after the refactoring.

## Review table

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Let the open mobile menu scroll inside itself (`max-height` from the viewport, `overflow-y: auto`), because it can be taller than the screen. | accepted | Real defect: on a phone in landscape the last links cannot be reached, which breaks FR-12 and WCAG 1.4.10. | Verified at 812×375: menu ends at 491 px, "Contact" and "Privacy" below the screen, still there after scrolling (header is sticky). `src/css/style.css:177-188`. Fix commit: after refactoring. |
| R-02 | When the menu is opened by the button, move focus to the first menu link. | accepted | The menu button comes after `<nav>` in the source, so Tab leaves the menu behind; breaks AC-13 "logical order" and WCAG 2.4.3. | Verified with the keyboard at 375×812: Enter on the menu button, then Tab → focus on "Contact me" in the page, not in the menu. `src/js/main.js:20-22`. |
| R-03 | Make the language buttons' accessible names start with the visible text ("KK — Қазақша"). | accepted | `aria-label="Қазақша"` hides the visible "KK", so voice control ("click KK") fails; WCAG 2.5.3 Label in Name. The `data-testid` markers stay unchanged. | Verified in `src/index.html:37-39`. |
| R-04 | Remove `action`, `method` and `enctype` from the form; disable the submit button in HTML and enable it in `main.js`; tighten CSP `form-action`. | accepted | Removes the Chromium Mixed Content warning (D-03). The reviewer correctly warned that deleting only `action` would send the form data to the server in the URL, which NFR-04 forbids. Visitors without JavaScript keep the visible e-mail link. | Warning seen in T-29. `main.js:75` always cancels the submit, so the attributes only matter without JavaScript. `src/index.html:170`, `src/.htaccess:22`. |
| R-05 | Header height (D-04): either (a) measure the header in JS and set `--header-h`, or (b) shrink the menu gaps and use `flex-wrap: nowrap`. | corrected | Option (b) does not work: measured, it still gives a 76 px header and at 900 px in RU it makes the page 983 px wide in an 885 px viewport (horizontal scrolling, breaks AC-12). Only option (a) is kept: set `--header-h` from the real header height on load, resize and `languagechange`. | Measured in the browser with temporary styles: RU needs about 1260 px for a one-line menu; at 1024 px header 89 px now, 76 px with (b); at 900 px `scrollWidth` 983 with (b). |
| R-06 | Add `Strict-Transport-Security`; change CSP to `img-src 'self'` and `connect-src 'none'`. | accepted | NFR-05 asks for HTTPS only; HSTS stops the first plain-HTTP request on later visits. No `data:` images and no `fetch` are used, so the tighter CSP removes unused permissions. Short `max-age` first, no `includeSubDomains` on the shared domain. | Verified: no HSTS line in `src/.htaccess:18-23`; T-25 header list has none. |
| R-07 | Set the success text after a short delay so a repeated confirmation is announced. | accepted | Small change; clearing and setting the same text in one step may not be announced by screen readers (WCAG 4.1.3). | Code verified in `src/js/main.js:76`, `:100`. Screen-reader behaviour itself was not tested (no screen reader in the test setup). |
| R-08 | Lower the message limit (e.g. to 1000) if long mailto URLs are cut off by mail programs. | rejected | It is a risk, not an observed failure: T-33 worked, and a 2000-character Cyrillic message is unlikely for a contact note. Lowering the limit would change a tested requirement without evidence. The visible e-mail address remains the fallback. | URL length checked by calculation: 2000 Cyrillic letters → about 12 000 characters after `encodeURIComponent`. Added to limitation L-04 in `docs/06_deployment.md`. |
| R-09 | Add one sentence to the privacy block listing what personal data is published. | accepted | FR-11 requires it, and the current text only says "limited to what I chose to publish". The list comes from `docs/02_content_privacy.md`, no new facts. | Verified: `src/index.html:206` and `privacy.text` in both dictionaries do not list the data. |
| R-10 | Without JavaScript the menu button does nothing: add a small script in `<head>` that sets a `js` class, and hide the menu only under it. | rejected | A blocking script in `<head>` for a rare case (no JavaScript on a phone) adds a file and a render delay. Without JavaScript the page is one long page in English and every block is reachable by scrolling. Kept as a documented limitation. | Noted in `docs/04_testing.md` §4 (graceful failure). |
| R-11 | Keep the e-mail address in one place; reword the success message so it does not repeat the address. | rejected | The address is part of the fallback in the success message ("If nothing happened, write to …"), which helps exactly when no mail program opens. After R-04 removes `action`, it appears in fewer places, and `check_site.py` would catch a broken mailto link. The change would touch three languages for little benefit. | Counted: 7 occurrences in `src/index.html`, `src/locales/kk.js`, `src/locales/ru.js`; 5 left after R-04 removes `action`. |
| R-12 | Bring `docs/03_design.md` in line with the code (validation method, `.tags` class, focus after menu link, example key, `<h1>` in intro). | accepted | AGENTS.md rule 4: documentation must match behaviour. | Verified lines 46, 51, 58, 63, 116 against `src/index.html:53`, `src/css/style.css:316`, `src/js/main.js:24`. |

## Summary

- Accepted: R-01, R-02, R-03, R-04, R-06, R-07, R-09, R-12 (8).
- Corrected: R-05 (1).
- Rejected: R-08, R-10, R-11 (3).
- The reviewer found no secrets, no unsafe HTML insertion, and no problems with the external links or the course markers. Its list of checks that passed is in `ai/exchange-06.md`.
