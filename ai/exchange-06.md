---
id: 6
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab) with a reviewer subagent (Claude Code general-purpose agent)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: review
---
## Prompt summary

I asked the assistant to start the agentic review of T7 itself. The assistant then started a separate, read-only reviewer agent. The reviewer got the review prompt that the assistant had proposed to me earlier in the session. To make the review independent, the reviewer was told not to edit anything and to report only findings it could point to in the code. Then the main assistant checked every finding in the code and in the browser, and proposed decisions for me to confirm.

## Exact prompt

My message (a reply to the assistant's suggestion to start the agentic review):

```
начни это сам
```

The review prompt given to the reviewer agent. The quoted part is the prompt the assistant had proposed to me earlier; the rest was added by the assistant:

```
You are an independent code reviewer for a student's static personal website. Repository root: C:\projects\Software engineering\sis6 (Windows). Read AGENTS.md first.

The student's review request (verbatim, Russian):
"Сделай ревью кода в src/ как отдельный ревьюер. Проверь соответствие требованиям (docs/requirements.csv, docs/03_design.md), безопасность (CSP, ввод формы, внешние ссылки, секреты), доступность (WCAG 2.1 AA) и поддерживаемость (AGENTS.md). Дай пронумерованный список замечаний R-01, R-02… с файлом, строкой, серьёзностью и предлагаемым исправлением. Ничего не исправляй, пока я не решу по каждому замечанию."

In English: review the code in src/ (index.html, 404.html, .htaccess, css/style.css, js/i18n.js, js/main.js, locales/kk.js, locales/ru.js, favicon.svg) against:
1. Requirements: docs/requirements.csv (FR/NFR/AC) and docs/03_design.md.
2. Security: Content-Security-Policy and other headers in src/.htaccess, contact-form input handling, external links, any secrets.
3. Accessibility: WCAG 2.1 AA (keyboard, focus, ARIA, labels, contrast, language attributes, reduced motion).
4. Maintainability: the conventions in AGENTS.md.

Rules:
- READ-ONLY. Do not edit, create or delete any file. Do not run git commands that change anything. You may run `python tests/check_site.py` and `node --check`.
- Do not open any network URLs.
- Already known (from testing in docs/04_testing.md), you may confirm or refine but mark as "known": D-03 the form's action="mailto:" triggers a Chromium Mixed Content warning; D-04 at 1024 px the header wraps to 89 px in KK/RU while --header-h is 64 px.
- Report only issues you can point to in the code, with exact file and line numbers. Do not invent problems; if something is fine, do not list it. Aim for roughly 6–12 findings, most important first; include small maintainability items if real.

Output format: a numbered list R-01, R-02, … Each item: title; file:line; category (requirements / security / accessibility / maintainability); severity (high / medium / low); what is wrong and why (cite the requirement ID, WCAG criterion or AGENTS.md rule); proposed fix (concrete). End with a short list of things you checked and found fine. Write the report in English.
```

## Complete response

### Reviewer agent's report (verbatim)

> I reviewed every file in `src/` against `requirements.csv`, `03_design.md`, `AGENTS.md` and WCAG 2.1 AA, without changing any files. I found 12 issues: three are medium (all accessibility) and nine are low, including the two known defects D-03 and D-04. `python tests/check_site.py` reports 0 failures, and `node --check` passes on all four JS files.
>
> ## Findings
>
> **R-01: The open mobile menu can be taller than the screen, so its last links cannot be reached**
> - File: `src/css/style.css:177-188` (`.site-nav`, `.site-nav.is-open`), with the sticky header at `style.css:96-102`
> - Category: accessibility / requirements. Severity: **medium**
> - What is wrong: below 900 px the menu hangs below the sticky header (`position: absolute; top: 100%`) and has no height limit or scrolling of its own. Eight links at about 50 px each plus padding make about 430 px, plus the 64 px header, so about 490 px in total. Scrolling the page does not move a sticky header, so whatever sticks out below the screen cannot be reached. Where this happens:
>   - a phone in landscape (about 340–375 px of visible height);
>   - a small phone in portrait once the browser bars are counted;
>   - a desktop at 200 % zoom (about 683 × 384 CSS px, which switches to the mobile layout).
>
>   In these cases "Contact" and "Privacy" are cut off. This breaks WCAG 1.4.4 Resize text, 1.4.10 Reflow and FR-12 ("A main navigation menu links to every content block").
> - Fix: let the open menu scroll inside itself, for example `.site-nav { max-height: calc(100vh - var(--header-h)); max-height: calc(100dvh - var(--header-h)); overflow-y: auto; overscroll-behavior: contain; }`. Then test at 812×375 and at 200 % zoom.
>
> **R-02: After the menu opens, Tab goes into the page behind it instead of into the menu**
> - File: `src/index.html:23-45` (DOM order: `<nav>`, then the language buttons, then the menu button); `src/js/main.js:20-22`
> - Category: accessibility. Severity: **medium**
> - What is wrong: the menu button comes after `<nav>` in the page source. After opening the menu with Enter or Space, the next Tab skips the menu and lands on "Contact me" (`index.html:57`). On a 375 px screen that link is probably covered by the open menu. To reach the menu links, a keyboard user has to Shift+Tab back past the three language buttons. This breaks WCAG 2.4.3 Focus Order and the AC-13 "logical order" requirement.
> - Fix (smallest): in `main.js`, when the menu opens, move focus to the first menu link: `if (open) { nav.querySelector('a').focus(); }`. Pass this in from the click handler only, not from the Escape or resize paths. Escape already returns focus to the button.
>   - Alternative: put the button before `<nav>` in the page source and keep the visual order with CSS `order`.
>
> **R-03: The language buttons' accessible names do not contain their visible labels**
> - File: `src/index.html:37-39`
> - Category: accessibility. Severity: **medium**
> - What is wrong: the buttons show "KK", "RU" and "EN", but `aria-label` replaces their names with "Қазақша", "Русский" and "English". A speech-control user who says "click KK" will not match the button. This breaks WCAG 2.5.3 Label in Name (Level A, part of 2.1 AA).
> - Fix: make each name start with the visible text, for example `aria-label="KK — Қазақша"`, `"RU — Русский"`, `"EN — English"`. Or remove `aria-label` and write `KK<span class="sr-only"> — Қазақша</span>`. The `data-testid` values stay as they are.
>
> **R-04: The form's `action="mailto:"` causes Chromium's Mixed Content warning (known D-03, confirmed)**
> - File: `src/index.html:170`; related: `src/.htaccess:22` (`form-action 'self' mailto:`)
> - Category: security / maintainability. Severity: low (known)
> - What is wrong: confirmed. With JavaScript on, `main.js:75` always cancels the submit, so `action`, `method` and `enctype` only matter without JavaScript.
> - Refinement: deleting only the `action` attribute is not safe. Without JavaScript the form would then submit to `index.html` itself. With `method` and `enctype` also removed (the default is GET), the name, e-mail and message would end up in the URL query string and in the host's access logs. That would break NFR-04 ("contact-form data never leaves the visitor's device except through their own e-mail client").
> - Fix:
>   1. Remove `action`, `method` and `enctype`.
>   2. Give the submit button `disabled` in the HTML and enable it at the top of the form block in `main.js`. Visitors without JavaScript still have the mailto link at `index.html:196`.
>   3. Optionally tighten the CSP to `form-action 'none'`, since the form is never really submitted.
>   4. Record the decision under D-03.
>
> **R-05: When the header wraps, `--header-h` is too small (known D-04, confirmed)**
> - File: `src/css/style.css:14` (`--header-h: 4rem`), used at `style.css:108`, `:205` and `:347`; the wrapping comes from `style.css:413-419` (`flex-wrap: wrap` on the desktop menu)
> - Category: requirements / accessibility. Severity: low (known)
> - What is wrong: confirmed. From 900 px up to about 1100 px the longer Kazakh and Russian labels wrap the menu to two lines. The 64 px `scroll-margin-top` then leaves section tops, and the focused invalid form field (the D-06 fix), partly under the header. R-01's suggested fix also uses `--header-h`.
> - Fix (choose one and update `03_design.md`):
>   - (a) In `main.js`, measure the header and set `--header-h` from its `offsetHeight`. Do this on load, on window `resize`, and on the custom `languagechange` event.
>   - (b) Shrink the desktop menu gap and padding (`style.css:417`, `:421`) and switch to `flex-wrap: nowrap`, then check at 900 px in KK and RU.
>
> **R-06: There is no HSTS header, and `img-src` allows `data:` although the site never uses it**
> - File: `src/.htaccess:18-23` (CSP on line 22)
> - Category: security. Severity: low
> - What is wrong:
>   - NFR-05 says the site is served "only over HTTPS". The 301 redirect (lines 4-7) still lets the very first plain-HTTP request be intercepted on every visit, because there is no `Strict-Transport-Security` header.
>   - `img-src 'self' data:` allows `data:` images, but no file in `src/` uses one. `connect-src 'self'` is also unused.
> - Fix:
>   1. Inside the `IfModule` block, add `Header always set Strict-Transport-Security "max-age=31536000"`. Start with a short `max-age` such as 300, check that the site still works, then raise it. Do not add `preload` or `includeSubDomains` on a shared free domain.
>   2. Change the CSP to `img-src 'self'` and `connect-src 'none'`.
>
> **R-07: A second successful submit may not be announced by screen readers**
> - File: `src/js/main.js:76` and `:100`
> - Category: accessibility. Severity: low
> - What is wrong: `status.textContent = ''` and then the same success text are set in the same step. Many screen readers announce nothing when a live region ends up with identical text, so the repeat confirmation is silent. This affects WCAG 4.1.3 Status Messages.
> - Fix: clear the status, then set the text after a short delay, for example `setTimeout(function () { status.textContent = successText.textContent; }, 100);`.
>
> **R-08: A 2000-character message makes a very long mailto URL**
> - File: `src/index.html:183` (`maxlength="2000"`); `src/js/main.js:50`, `:93-98`
> - Category: requirements. Severity: low
> - What is wrong: `encodeURIComponent` turns each Cyrillic or Kazakh letter into 6 characters. A full-length KK or RU message therefore produces a mailto URL of about 12,000 characters. Some mail clients and OS handlers shorten long mailto URLs, so the prefilled body could be cut off (AC-11). T-33 tested only a short message. This is a risk to test, not a confirmed failure.
> - Fix: test T-33 again with a full 2000-character Russian message in the Windows mail app and Outlook. If the body is cut, lower the limit (for example to 1000) in the HTML, in `main.js:50-51` and in the three `contact.errorMessage` strings, and update `tests.csv` T-13.
>
> **R-09: The privacy block does not say what personal data is published**
> - File: `src/index.html:206`; `src/locales/kk.js:89`; `src/locales/ru.js:89`
> - Category: requirements. Severity: low
> - What is wrong: FR-11 requires the privacy block to state "what personal data is published". The text only says the information "is limited to what I chose to publish" and never lists it.
> - Fix: add one sentence in all three languages, for example "Published here: my name, university, major and year of study, school, study e-mail address and GitHub profile." Mirror it in `docs/02_content_privacy.md` §7. Upload it together with the pending D-01 re-upload.
>
> **R-10: Without JavaScript, the menu button on mobile does nothing**
> - File: `src/index.html:42-45`; `src/css/style.css:177-178` (`.site-nav { display: none }`)
> - Category: requirements / accessibility. Severity: low (already noted in `04_testing.md` §4)
> - What is wrong: the navigation is hidden by CSS, and only JavaScript can show it. Without JavaScript the visible menu button does nothing, so FR-12 navigation is unavailable on narrow screens. The page shows a control that does not work.
> - Fix: a JavaScript-only CSS class to hide the menu (the variant below needs a small file loaded in `<head>` without `defer`, since inline scripts are banned). Two ways:
>   - Load a tiny same-origin script, without `defer`, in `<head>`. It runs `document.documentElement.className += ' js'`. Then hide the menu and show the button only under `.js` (`.js .site-nav { display: none }`, `.menu-toggle` visible only under `.js`).
>   - Or keep things as they are and record this as an accepted limitation in `03_design.md` D-02.
>
> **R-11: The contact e-mail address is repeated in seven places**
> - File: `src/index.html:170` (twice: `action` and `data-recipient`), `:189`, `:196` (twice: `href` and link text); `src/locales/kk.js:84`; `src/locales/ru.js:84`
> - Category: maintainability. Severity: low
> - What is wrong: changing the address means editing seven places in three files. Missing one would send messages to the wrong address or show the wrong one. This goes against NFR-07 (content in one place).
> - Fix: keep the address only in `data-recipient` and the contact link (and drop `action` per R-04). Reword `contact.success` in all three languages to point to the visible address, for example "If nothing happened, use the e-mail address under 'Other ways to reach me'." Or have `main.js` append the recipient to the status text.
>
> **R-12: `03_design.md` no longer matches the code**
> - File: `docs/03_design.md:46`, `:51`, `:58`, `:63`, `:116`, compared with `src/index.html:170`, `src/js/main.js:24` and `:43-51`, and `src/css/style.css:316`
> - Category: maintainability. Severity: low
> - What is wrong (AGENTS.md acceptance rule 4 says docs must be updated when behaviour or design changes):
>   - line 116 says the "HTML Constraint Validation API" is used for form checks, but the form has `novalidate` and uses its own regex and length checks;
>   - line 51 names a `.tag` class, but the CSS uses `.tags li`;
>   - line 58 says focus returns to the menu button after a link is chosen, but `main.js:24` calls `setMenu(false, false)`, so this happens only on Escape;
>   - line 63's example key `aria-label:menu.open` does not exist (the code uses an sr-only span with key `nav.menu`);
>   - line 46 says every section has an `<h2>`, but the intro section uses `<h1>`.
> - Fix: correct those five lines in `03_design.md` and add a change-log row. No code change is needed.
>
> ## Checked and found fine
> - **CSP fit:** no inline `<script>`, no `style=""`, no `on*=` handlers, so the page works under the current CSP. The only inline elements are SVG icons, which `img-src` does not affect. `frame-ancestors 'none'`, `object-src 'none'` and `base-uri 'self'` are set.
> - **Safe text insertion:** all dynamic text goes in through `textContent` / `setAttribute`, and there is no `innerHTML` anywhere (`i18n.js:57`, `:62`; `main.js:76`, `:100`, `:105`).
> - **Mailto building:** subject and body go through `encodeURIComponent`, so form input cannot inject extra headers. The recipient comes from a fixed attribute.
> - **Form input handling:**
>   - input is trimmed, and each field has a length limit in both `maxlength` and the JavaScript check;
>   - the e-mail field is checked with a pattern;
>   - `aria-invalid` / `aria-describedby` are set and cleared correctly, and focus moves to the first invalid field;
>   - every field has a `<label for>`, and the error messages are translated (AC-10).
> - **External links:** all three are `https://` with `target="_blank" rel="noopener noreferrer"` and a translated "(opens in a new tab)" hint. There are no `http://` assets.
> - **Secrets:** none in `src/`; the only address is the public study e-mail (P-11).
> - **Language:** `<html lang>` changes to kk/ru/en; the title, meta description and ARIA labels are translated; the buttons have `lang` attributes; `aria-pressed` is kept up to date. A missing dictionary falls back to English (AC-16), and a blocked `localStorage` is caught with `try/catch`.
> - **Keyboard and motion:** the skip link targets `<main tabindex="-1">`. `:focus-visible` shows a 3 px outline. The menu has `aria-expanded` and `aria-controls` and closes on Escape with focus returned. Smooth scrolling and the reveal animation are both turned off under `prefers-reduced-motion`, in CSS and in JS. Content stays visible if JavaScript fails.
> - **Contrast:** spot checks pass. Error red `#b42318` on the page background is about 6:1, and input borders `#8a8f98` on white are about 3.3:1, which meets the 3:1 rule for UI components (1.4.11).
> - **Project rules:**
>   - all course markers are present exactly once (`data-testid`, the eight `data-section` values);
>   - `data-i18n` sits only on leaf elements (checked with a script);
>   - the scripts use ES5 syntax inside IIFEs;
>   - files are UTF-8 without BOM;
>   - `kk.js` and `ru.js` have the same keys as the HTML.
> - **Content:** it matches `docs/02_content_privacy.md`. No facts are invented, nothing is called "open source", and no other people are named.
> - **`.htaccess` and 404 page:** the HTTPS redirect also works behind the host's proxy; `Options -Indexes`, `ErrorDocument 404` and the UTF-8 charset are set. The 404 page is in three languages, each section has its own `lang`, and it links home (AC-17).
>
> Nothing has been fixed. Each item waits for your decision, as you asked.

### Main assistant's messages during the exchange

> Recorded your manual checks (T-31…T-33, 31 of 33 PASS). Now starting the agentic review with a separate reviewer agent, using the review prompt I suggested earlier.

> While the reviewer runs, committing the manual test records.

> The reviewer reported 12 findings. Now I'm checking each one myself in the code and in the browser before proposing decisions.

> R-01 confirmed: in landscape, "Contact" and "Privacy" sit below the screen and stay there when scrolling. Checking R-02 (focus after opening the menu) with the real keyboard.

> R-02 confirmed: after opening the menu with Enter, Tab jumps to "Contact me" in the page, not into the menu. Now measuring at which widths the header wraps (R-05 / D-04).

> Every finding checks out in the code. I also measured R-05: the reviewer's option (b), a no-wrap menu, would cause horizontal scrolling at 900 px in RU and still leave the header at 76 px, so that suggestion needs correcting. Now writing the review table and the exchange record.

The final message to me (decisions to confirm) is the one that accompanies the commit of this file. Its content is the table in `docs/05_ai_review.md`.

## Output used

- `docs/05_ai_review.md`: review table R-01…R-12 with proposed decisions (8 accepted, 1 corrected, 3 rejected), reasons and evidence.
- `docs/06_deployment.md`: limitation L-04 extended with the long-mailto risk (R-08).

## Problems found

- One suggestion was wrong. R-05 option (b) assumed that a tighter, non-wrapping menu would fit. Measurements showed that the Russian menu needs about 1260 px for one line. With option (b) the header is still 76 px at 1024 px, and at 900 px the page becomes wider than the screen. The suggestion was corrected to option (a).
- Two findings are risks, not confirmed defects: R-07 (no screen reader was available to test) and R-08 (no long message was sent through a real mail program). They are marked that way in the table.
- The reviewer worked only from the code and could not run a browser. Its estimate of the menu height (about 490 px) was confirmed by measurement: the menu ends at 491 px.

## Changes made

- No site code was changed in this exchange. The accepted and corrected items are implemented in the refactoring step (`ai/exchange-07.md`) after I confirm the decisions.

## Verification sources

- Code lines cited by the reviewer, re-read in `src/` and `docs/03_design.md`.
- Browser measurements on the local copy (`python -m http.server`, built-in Chromium):
  - 812×375: menu bottom 491 px, "Contact" and "Privacy" cut off;
  - 375×812: Enter on the menu button, then Tab → focus on "Contact me";
  - 1280 px: Russian menu links 776 px wide;
  - 1024 px RU: header 89 px, and 76 px with option (b);
  - 900 px RU with option (b): `scrollWidth` 983 in an 885 px viewport.
- `python tests/check_site.py` → 0 failures (run by the reviewer and again before the commit).
