# T8. Deployment and launch evidence

| Item | Value |
|---|---|
| Public URL | https://24b031775.freedev.app |
| Hosting | InfinityFree, free plan, free subdomain on `freedev.app` |
| HTTPS | System-wide certificate for InfinityFree free subdomains (custom certificates are not offered for them) |
| Upload method | InfinityFree File Manager → `htdocs` → Upload & Unzip of an archive built from `src/` |
| First deployment | 2026-12-06 |
| Release tag | `v1.0` (commit SHA recorded in `submission/04_Demo.txt` and the submission form) |
| Repository | https://github.com/Theleriz/tsis01-24B031775 |

## Deployment steps performed

1. Created the InfinityFree hosting account and the free subdomain `24b031775.freedev.app` (done by me in the InfinityFree dashboard).
2. Opened **SSL Certificates**: the dashboard reported that free subdomains are automatically protected by a system-wide certificate, so no certificate request was needed.
3. Built `dist/site.zip` from `src/` (`.htaccess`, `404.html`, `css/`, `favicon.svg`, `index.html`, `js/`, `locales/`).
4. Uploaded and unzipped it into `htdocs` with the File Manager; verified that the files sit directly in `htdocs`.

## Checks on the deployed site (2026-12-06)

Performed with the AI assistant (Claude Code) in its built-in browser and with `curl`.

| Check | Result |
|---|---|
| `https://24b031775.freedev.app/` opens over HTTPS | PASS |
| `http://` redirects to `https://` | PASS (final URL `https://24b031775.freedev.app/`) |
| All assets load with status 200: `css/style.css`, `locales/kk.js`, `locales/ru.js`, `js/i18n.js`, `js/main.js` | PASS |
| No `http://` (insecure) assets or links | PASS |
| UTF-8: page `characterSet` = UTF-8; server sends `text/html; charset=utf-8`, JS as `application/javascript; charset=utf-8` | PASS |
| Language switching KK → RU → EN changes headings, `<title>` and `<html lang>` (`kk`, `ru`, `en`); Kazakh letters (ә, қ, ң, ө, ү, і) display correctly | PASS |
| Unknown URL returns HTTP 404 with the trilingual `404.html` | PASS |
| Security headers from `.htaccess` are sent: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` | PASS (first deployment; after the second one also `Strict-Transport-Security`, see below) |
| 375 px viewport: no horizontal scrolling (`scrollWidth` = 375), menu button visible | PASS — screenshot [`evidence/screenshots/deployed-mobile-375-en.jpg`](evidence/screenshots/deployed-mobile-375-en.jpg) |
| Cookies | Only `__test`, set by the InfinityFree anti-bot system; the site's own code sets none. Disclosed in the privacy block (see below). |

## Hosting limitations

| ID | Limitation | Effect | Handling |
|---|---|---|---|
| L-01 | InfinityFree anti-bot check: the first response is a JavaScript page (`aes.js`) that sets the `__test` cookie and reloads. | Visitors must allow JavaScript and cookies to open the site; command-line clients without a browser User-Agent get the connection closed, and with one they receive only the challenge page. Automated checks must use a real browser. | Disclosed in the privacy statement in all three languages; listed in `04_Demo.txt`. |
| L-02 | The `__test` cookie is set by the host, not by the site. | AC-15 is checked as "no cookies set by the site's own code". | Privacy text updated on 2026-12-06 after the cookie was observed. |
| L-03 | Free hosting has no uptime guarantee; the dashboard showed a notice about unreachable IP addresses on the platform. | The site can be temporarily unavailable. | Full source is kept in the public GitHub repository for recovery. |
| L-04 | Contact form uses `mailto:`. | Visitors without a configured e-mail program cannot send the form directly. A message close to the 2000-character limit in Kazakh or Russian becomes a mailto link of about 12 000 characters, which some mail programs may shorten (review finding R-08). | The e-mail address is shown as text next to the form. |

## Second deployment (2026-12-06)

What changed since the first upload:
- the privacy text mentions the hosting cookie and lists the published data;
- the refactoring after the agentic review (`docs/05_ai_review.md`);
- the intro sentence no longer mentions algorithms;
- the `.htaccess` adds HSTS and a stricter CSP;
- asset links carry `?v=3`.

| Item | Value |
|---|---|
| Files uploaded | `.htaccess`, `404.html`, `index.html`, `css/style.css`, `js/main.js`, `locales/kk.js`, `locales/ru.js` (`favicon.svg` and `js/i18n.js` unchanged) |
| Upload method | File Manager, "Files" option, one folder at a time. "Zip & Extract" of `dist/site.zip` failed with "Invalid response from server", and none of the files on the host changed. |
| Checks | T-40, T-41, T-42 in `docs/tests.csv` (raw output in `evidence/t6-test-log.md`) — all PASS |

| Check after the second upload | Result |
|---|---|
| New files served; asset links `?v=3`, all 200 with `charset=utf-8` | PASS |
| `Strict-Transport-Security: max-age=86400`; CSP `img-src 'self'`, `connect-src 'none'`, `form-action 'none'` | PASS |
| Privacy text with `__test` sentence and list of published data in KK, RU, EN (AC-15) | PASS |
| New intro sentence in KK, RU, EN | PASS |
| 375 px: no horizontal scrolling in all languages; menu focus and Escape; 812×375 menu scrolls | PASS |
| Form: errors, status, button enabled by JavaScript; header offset updated under the hosting CSP | PASS |
| `http://…/no-such-page` → HTTPS 404 page with styles | PASS |
| Console: no messages from the new page | PASS |

Note: right after the upload, the test browser first showed its old cached copy of the page. Visitors may also see the old version until their browser checks for a new one. The old page requests the old, unversioned asset URLs. It gets either its cached old files or the new ones from the server. In the second case, reading the code shows that the new `main.js` should still work with the old page, but this combination was not tested. The new page always loads the new `?v=3` files (D-08 in `04_testing.md`).

## Third deployment (2026-12-06): design polish and hero globe

What changed: the CSS polish pass (`docs/03_design.md` §7.1), the hero globe drawn by the new `js/globe.js` (§7.2), and asset links `?v=5`.

| Item | Value |
|---|---|
| Files uploaded | `index.html`, `404.html`, `css/style.css`, `js/globe.js` (new) |
| Upload method | File Manager, "Files" option. The first attempt did not reach the host. The second failed with "Uploads are only allowed to htdocs folders for security reasons", because the upload goes into the folder that is open, not the one highlighted in the tree. After opening `htdocs`, `htdocs/css` and `htdocs/js` with a double-click, the upload worked. |
| Checks | T-47 in `docs/tests.csv` (raw output in `evidence/t6-test-log.md`) — PASS |

Note on caching: before the upload, the test browser requested `css/style.css?v=5` while the host still had the old file, and kept that old copy under the `?v=5` URL. The live check therefore loaded the same server file under another query (`?fresh=t47`); the server returned the new 15,182-byte file. Visitors who did not open the site in the minutes between the `index.html` and `style.css` uploads get the new files. A new version number (`?v=6`) with the next upload would remove the remaining risk.

