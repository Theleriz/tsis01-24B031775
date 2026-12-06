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
| Security headers from `.htaccess` are sent: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` | PASS |
| 375 px viewport: no horizontal scrolling (`scrollWidth` = 375), menu button visible | PASS — screenshot [`evidence/screenshots/deployed-mobile-375-en.jpg`](evidence/screenshots/deployed-mobile-375-en.jpg) |
| Cookies | Only `__test`, set by the InfinityFree anti-bot system; the site's own code sets none. Disclosed in the privacy block (see below). |

## Hosting limitations

| ID | Limitation | Effect | Handling |
|---|---|---|---|
| L-01 | InfinityFree anti-bot check: the first response is a JavaScript page (`aes.js`) that sets the `__test` cookie and reloads. | Visitors must allow JavaScript and cookies to open the site; command-line clients without a browser User-Agent get the connection closed, and with one they receive only the challenge page. Automated checks must use a real browser. | Disclosed in the privacy statement in all three languages; listed in `04_Demo.txt`. |
| L-02 | The `__test` cookie is set by the host, not by the site. | AC-15 is checked as "no cookies set by the site's own code". | Privacy text updated on 2026-12-06 after the cookie was observed. |
| L-03 | Free hosting has no uptime guarantee; the dashboard showed a notice about unreachable IP addresses on the platform. | The site can be temporarily unavailable. | Full source is kept in the public GitHub repository for recovery. |
| L-04 | Contact form uses `mailto:`. | Visitors without a configured e-mail program cannot send the form directly. A message close to the 2000-character limit in Kazakh or Russian becomes a mailto link of about 12 000 characters, which some mail programs may shorten (review finding R-08). | The e-mail address is shown as text next to the form. |

## Change after first deployment

- The privacy text (EN in `index.html`, RU and KK in `locales/`) now mentions the hosting cookie. The updated files must be uploaded again (`index.html`, `locales/ru.js`, `locales/kk.js`) and the check repeated.
