# T6. Testing, security and quality

| Item | Value |
|---|---|
| Date | 2026-12-06 |
| Version tested | Deployed site https://24b031775.freedev.app (first upload of 2026-12-06), plus `src/` at commit `040dbb2` for the local checks |
| Test cases | [`tests.csv`](tests.csv): 47 tests (45 PASS, 2 FAIL); every AC-01…AC-17 is covered at least once. Both FAIL results are earlier runs that were fixed and re-tested: T-08 (old AC-09 wording, re-tested in T-30) and T-19 (old files on the host, re-tested in T-40) |
| Raw outputs | [`evidence/t6-test-log.md`](evidence/t6-test-log.md); screenshots in [`evidence/screenshots/`](evidence/screenshots/) |
| Who ran the tests | T-01…T-30, the re-tests after the refactoring (T-34…T-39) the checks after the second upload (T-40…T-42) and the re-tests of the design changes and the third upload (T-43…T-47) were run with the AI assistant (Claude Code) in the built-in Chromium browser of the Claude desktop app, and I reviewed the outputs. T-31…T-33 (another person, other browsers, real mail program) were done by me; see section 6. |

## 1. Automated checks

| Check | Tool / command | What it covers | Result |
|---|---|---|---|
| Static site check | `python tests/check_site.py` | UTF-8 without BOM; course markers (`data-testid` for kk, ru, en and menu; 8 `data-section` values exactly once); `<meta charset>`, viewport, title; `alt` on every `<img>`; no `http://` links or assets; internal anchors and local files exist; every `data-i18n` key exists in `kk.js` and `ru.js` and no key is unused; `404.html` and `.htaccess` rules | 0 failures (T-26) |
| JavaScript syntax | `node --check` on `js/i18n.js`, `js/main.js`, `locales/kk.js`, `locales/ru.js` | Parse errors | OK (T-26) |
| ES5-only syntax | `grep` for `=>`, `let`, `const` and template literals in `src/js` and `src/locales` | Older browsers can parse the scripts (AGENTS.md rule) | No matches (T-28) |
| Colour contrast | WCAG 2.x relative-luminance formula over all text/background pairs in `:root` | NFR accessibility, ≥ 4.5:1 | Lowest 6.57:1 (T-18) |
| Secret scan | `git log -p --all` searched for password, passwd, api key, secret, token, FTP user/password and private key headers | No credentials in the repository or its history | Only rule text in docs, no values (T-27) |
| In-page scripts | Short JavaScript checks run in the browser (language coverage of all 72 keys, overflow at 375 px, focus order, headers) | Repeatable checks on the deployed site | See the log |

## 2. Manual and browser tests

All scripted browser tests ran on the deployed site, except T-21 and T-22. Those two need missing translation files, so they ran on a local copy. Viewports: 1024×768 (desktop) and 375×812 (mobile emulation in the same browser).

| Category required by the task | Tests |
|---|---|
| Navigation | T-04, T-05 |
| Three-language switching | T-01, T-02, T-03 (and every content test in KK, RU, EN: T-06, T-07, T-08, T-30) |
| Responsive layouts (375 px and desktop) | T-14, T-15 |
| Links | T-09 |
| Forms | T-10, T-11, T-12, T-13 |
| Accessibility (keyboard, alt, contrast) | T-16, T-17, T-18 |
| Browser compatibility | T-28, T-29 (Chromium), T-32 (Safari or phone browser, Firefox), T-39 (browser cache) |
| Error handling | T-21, T-22, T-23 |
| Deployed-site checks | T-19, T-24, T-25, T-40, T-41, T-42, T-47 and all browser tests above |

## 3. Traceability: acceptance criteria → tests

| AC | Short description | Tests | Result |
|---|---|---|---|
| AC-01 | KK switches all text, title, meta, `lang` | T-01 | PASS |
| AC-02 | KK → RU → EN, no untranslated strings | T-02 | PASS |
| AC-03 | Chosen language is remembered | T-03 | PASS |
| AC-04 | Name, intro, switcher on the first screen | T-04 | PASS |
| AC-05 | Education reachable from navigation | T-05, T-36 | PASS |
| AC-06 | Subjects with name and description | T-06 | PASS |
| AC-07 | Plans in the selected language | T-07 | PASS |
| AC-08 | Project links open HTTPS in a new tab | T-09 | PASS |
| AC-09 | Hobbies and activities (achievements, if any) | T-08, T-30 | T-08 FAIL against the old wording; requirement corrected (D-02); T-30 **PASS** |
| AC-10 | Form errors in the current language | T-10, T-11 | PASS |
| AC-11 | E-mail program opens with prefilled data | T-12, T-33, T-37 | PASS |
| AC-12 | 375 px: no horizontal scroll, menu works | T-14, T-15, T-34, T-42, T-43, T-45, T-46, T-47 | PASS |
| AC-13 | Keyboard focus, order, skip link | T-16, T-35 | PASS |
| AC-14 | Images have alt text | T-17 | PASS |
| AC-15 | Privacy statement, no own cookies | T-19, T-20, T-38, T-40 | T-19 FAIL (old files, D-01); after the second upload T-40 **PASS** |
| AC-16 | Page usable without translation data | T-21, T-22 | PASS |
| AC-17 | Not-found page with link home | T-23 | PASS |

## 4. Security and dependability review

| Area | What was checked | Finding |
|---|---|---|
| HTTPS | `http://` request, final URL, insecure references (T-24) | Redirects to HTTPS; 0 `http://` references. Certificate is the InfinityFree system-wide one for free subdomains. |
| Security headers | Response headers of the deployed page (T-25) | `Content-Security-Policy` (same-origin scripts and styles only, `frame-ancestors 'none'`, `object-src 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` are sent. After the review (R-06) `src/.htaccess` also sends `Strict-Transport-Security: max-age=86400` and a tighter CSP (`img-src 'self'`, `connect-src 'none'`, `form-action 'none'`); confirmed on the deployed site in T-41. |
| Input validation | Empty fields, invalid e-mail, 2001-character message, HTML/script in fields (T-10, T-13) | All rejected or treated as text. Text is inserted with `textContent` only; the message leaves the browser only through the visitor's own e-mail program. |
| Data storage | Cookies and `localStorage` in the browser (T-19) | The site's code stores only `lang` in `localStorage`. The only cookie is `__test` from the hosting anti-bot system (disclosed in `src/`, not yet on the deployed site). No form data is stored or sent to a server. |
| Secret handling | History scan (T-27); `.gitignore` | No credentials anywhere. Hosting and FTP details are never written to files; `.claude/`, `task/` and `dist/` are ignored. |
| Authentication | Scope (D-05 in `03_design.md`) | None: the site has no accounts or admin area, so there is no login to attack. |
| Graceful failure | Missing dictionaries (T-21, T-22), unknown URL (T-23), JavaScript disabled (by design) | The page falls back to English and stays usable; the 404 page works. Without JavaScript the content stays readable in English (D-02 in `03_design.md`), but the mobile menu does not open; on a phone the blocks are still reachable by scrolling. |
| Third-party code | Dependencies | None: no frameworks, CDNs, web fonts or analytics, so there is no supply-chain risk on the page. |
| Backup of source | Repository | Full source and history on GitHub (`Theleriz/tsis01-24B031775`) and on my laptop; the deployed copy can be rebuilt from `src/` at any time. |

## 5. Defects and corrections

| ID | Found by | Defect | Severity | Status / correction |
|---|---|---|---|---|
| D-01 | T-19 | The deployed site still has the privacy text without the hosting-cookie sentence (`index.html`, `locales/kk.js`, `locales/ru.js` were changed after the first upload). | medium | **Fixed** by the second upload on 2026-12-06; T-40 passes. |
| D-02 | T-08 | AC-09 asks for achievements, but none are listed: I did not supply any, and inventing them is forbidden (F-03). | low | **Fixed in the requirements.** I chose to reword FR-07, US-05 and AC-09 to "achievements, if any" (`01_requirements.md` v0.3, change log). The content stays unchanged; T-30 passes. |
| D-03 | T-29 | Chromium logs a "Mixed Content" warning because the form's `action` is `mailto:` (kept as a no-JavaScript fallback). The form still works. | low | **Fixed** in the refactoring (review R-04): no `action`/`method`/`enctype`, button enabled by JavaScript; T-37 shows an empty console. |
| D-04 | T-05, T-15 | At 1024 px the header wraps to two lines in KK and RU (89 px), but `scroll-margin-top` assumes 64 px. Sections reached from the menu start partly under the header; headings stay visible because of section padding. | low | **Fixed** in the refactoring (review R-05, corrected): `main.js` measures the header into `--header-offset`; T-36. |
| D-05 | T-22 | If one dictionary fails to load, pressing its button does nothing, with no message. | low | **Accepted.** Files are served from the same host, so this is unlikely; the page stays usable. |
| D-06 | Implementation check (`ai/exchange-03.md`) | A focused invalid form field could be hidden under the sticky header. | low | **Fixed** before T6 with `scroll-margin-top` on form fields; T-10 shows focus on the field. |
| D-07 | Deployment check (`ai/exchange-04.md`) | The hosting sets a `__test` cookie that the privacy text did not mention. | medium | **Fixed** (privacy text in three languages), deployed with the second upload; T-40. |
| D-08 | Refactoring check (T-39) | After `index.html` and `main.js` changed, the browser used the new page with the old cached script, so the Send button stayed disabled. Visitors with a cached copy would see the same after an upload. | medium | **Fixed**: asset links carry a version string (`?v=2`), `check_site.py` accepts it, and `AGENTS.md` says to raise it when an asset changes. |
| D-09 | Polish-pass check (T-44) | On screens 640 px and wider the 404 page had no top padding: `.container { padding: 0 1.5rem }` in the media query overrode `.not-found`. | low | **Fixed** with the selector `.container.not-found` (`docs/03_design.md` §7.1). |

## 6. Checks done by me on real devices and with another person

P-01…P-03 were done by me, not by the AI assistant. I reported the results in the chat on 2026-12-06, and they are recorded here as I reported them. I did not write down times, browser versions or per-task comments, so they are not listed.

| ID | Item | Result | Test |
|---|---|---|---|
| P-01 | Manual test with one other person (participant P1), following the protocol below | Works: we went through the protocol together; no problems were found | T-31 |
| P-02 | Other browsers: Safari or a phone browser, and Firefox | Works | T-32 |
| P-03 | Real e-mail program (AC-11): send the form on a device with a mail app | Works | T-33 |
| P-04 | Repeat T-19, T-25 and T-29 on the deployed site after the upload (D-01, new headers) | Done after the second upload: T-40, T-41, T-42 | T-40…T-42 |

### Protocol for the test with another person (P-01)

The participant and I checked the site together. Tasks of the protocol:

1. Open https://24b031775.freedev.app and tell me whose site it is and what I study.
2. Switch the site to Kazakh, then to Russian.
3. Find which subjects I have completed and name one.
4. Open one of my projects on GitHub, then come back.
5. Send me a short message through the contact form. First try it with a wrong e-mail address.
6. Find what the site does with your data.

Result: we went through the tasks together and the site worked. I did not record per-task times or comments.

## 7. Limitations of these tests

- The scripted browser tests ran in one browser engine (Chromium), and their 375 px tests used viewport emulation. Real phones and other browsers were covered only by my own checks (T-31, T-32), which have less detail.
- The tests were driven by an AI assistant. I reviewed every result in the log; nothing in `tests.csv` was added without a recorded output.
- The InfinityFree anti-bot page blocks command-line tools, so all checks of the deployed site were done inside a real browser.
