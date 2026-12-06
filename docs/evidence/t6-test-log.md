# T6 test log — 2026-12-06

These are the raw outputs behind `docs/tests.csv`. The tests ran in the Chromium-based built-in browser of the Claude desktop app (Code tab). The browser was driven by the AI assistant, and I checked the results. Each check is a short script run in the page, or a keyboard action followed by a script that reads the result. Values are copied from the tool output and shortened only where marked with "…".

- Deployed site: https://24b031775.freedev.app (the version uploaded on 2026-12-06, before the privacy-text update).
- Local copies: `python -m http.server` on 127.0.0.1.

## T-01, T-02 — language switching (deployed, 1024×768)

The test switched EN → KK → RU → EN and compared every `[data-i18n]` element with its English text.

```
kk: { keys: 72, identicalToEnglish: [], lang: "kk", titleChanged: true, metaChanged: true, pressed: "true" }
ru: { keys: 72, identicalToEnglish: [], lang: "ru", titleChanged: true, metaChanged: true, pressed: "true" }
en: { lang: "en", title: "Zhanat Rishat — Information Systems student at KBTU" }
kkLetters: true
```

## T-03 — saved language (deployed)

```
click RU → localStorage.lang = "ru"
open https://24b031775.freedev.app/ again → { lang: "ru", h2: "Образование" }
```

## T-04, T-05, T-09, T-17 — first screen, Education link, external links, images (deployed, 1024×768)

```
ac04: { viewport: "1024x768", name: true, intro: true, switcher: true }   (all inside the first viewport)
ac05: { hash: "#education", headerH: 89, sectionTop (after scroll): 72,
        text: "Образование | Университет · сейчас | Казахстанско-Британский технический университет (КБТУ) |
               Информационные системы · 3 курс | Школа | Средняя школа Жанаталап | Село Жанаталап" }
external links: 4 × { https: true, target: "_blank", rel: "noopener noreferrer", new-tab hint: true }
  https://github.com/Theleriz, https://github.com/Theleriz/TaskBoot, https://github.com/Theleriz/OpenCapClone, https://github.com/Theleriz
  TaskBoot opened: title "GitHub - Theleriz/TaskBoot · GitHub"; OpenCapClone → 200; profile → 200
ac14: { img: 0, svgs: 3, svgsHidden: true }
cookies: ["__test"]   localStorage keys: ["lang"]   transferred page weight ≈ 14 KB
```

## T-06, T-07, T-08 — content in three languages (deployed)

```
en: { subjects: "6 cards, all filled=true", plans: 88 chars, activities: 6 items, projects: 2 }
kk: { subjects: "6 cards, all filled=true", plans: 109 chars, activities: 6 items, projects: 2 }
ru: { subjects: "6 cards, all filled=true", plans: 106 chars, activities: 6 items, projects: 2 }
```

The activities block contains 3 hobbies and 3 activities beyond studies. It has no achievements list: no awards were supplied (F-03 in `docs/02_content_privacy.md`).

## T-30 — activities after AC-09 was reworded (deployed)

```
kk: groups ["Хобби", "Оқудан тыс"], 6 items: Гитарада ойнау; Бокс — досыммен бірге жаттығамын; Жаяу саяхат (хайкинг);
    ҚазҰУ зертханасындағы жұмыс; Іс-шараларда волонтерлік; ҚБТУ студенттерінің зерттеу жобасына қатысу (OpenCapClone)
ru: groups ["Хобби", "Вне учёбы"], 6 items: Игра на гитаре; Бокс — тренируюсь вместе с другом; Походы (хайкинг);
    Работа в лаборатории КазНУ; Волонтёрство на мероприятиях; Участие в студенческом исследовательском проекте КБТУ (OpenCapClone)
en: groups ["Hobbies", "Beyond studies"], 6 items: Playing the guitar; Boxing — I train together with a friend; Hiking;
    Work in a laboratory at KazNU; Volunteering at events; Taking part in a KBTU student research project (OpenCapClone)
award/prize words (EN, RU, KK) in the block: false
```

## T-10 … T-13 — contact form (deployed)

Input: name and message empty, e-mail `not-an-email`, then Send.

```
invalid: { errors: ["Please enter your name.", "Please enter a valid e-mail address.",
                    "Please write a message (up to 2000 characters)."],
           focus: "cf-name", ariaInvalid: ["true","true","true"], describedBy: "cf-email-error",
           status: "", stayed on page: true }
errorsInKk: ["Атыңызды енгізіңіз.", "Дұрыс электрондық пошта мекенжайын енгізіңіз.", "Хабарлама жазыңыз (2000 таңбаға дейін)."]
```

In RU, the same input gives the result in screenshot `screenshots/t11-form-errors-ru.jpg`.

Valid input: name `<b id="inj">x</b>`, e-mail `tester@example.com`, message `Hello <script>x</script>`.

```
valid: { errorsVisible: 0, injectedElement: false,
         status: "Your e-mail program has been opened. If nothing happened, write to r_zhanat@kbtu.kz." }
message of 2001 characters: maxlength = 2000, over2000Rejected: true
second valid run (name "Test Reader"): same status text; no network request was made
```

The hand-off is `window.location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)` (`src/js/main.js:96`). The embedded browser has no e-mail program, so the mail window itself could not be observed.

## T-14 — 375×812 (deployed)

```
before: { w: 375, scrollW: 375, menuVisible: true, langVisible: true, navShown: false, expanded: "false" }
menu click: { expanded: "true", navShown: true, links: 8 }
Escape: { expanded: "false", focusOnMenu: true }
menu → "Projects": { expanded: "false", hash: "#projects" }
overflowing elements: []
per language: kk { scrollW: 375, over: 0 }, ru { scrollW: 375, over: 0 }, en { scrollW: 375, over: 0 }
```

Screenshot: `screenshots/t14-mobile-375-kk-menu.jpg`.

## T-15 — desktop 1024×768 (deployed)

```
kk { scrollW: 1009, headerH: 89 }, ru { scrollW: 1009, headerH: 89 }, en { scrollW: 1009, headerH: 65 }
menuButtonShown: false, navVisible: true, .duo columns: "304.263px 608.537px"
```

`scrollW` 1009 is the viewport width minus the vertical scrollbar, so there is no horizontal scrolling.

## T-16 — keyboard (deployed)

```
1st Tab → "skip-link 'Skip to content'", visible: true, outline: "solid 2.4px"
4th Tab → "Education" (nav)
focus order: Skip to content, Zhanat Rishat, About, Education, Subjects, Activities, Projects, Plans,
             Contact, Privacy, lang-kk, lang-ru, lang-en, Contact me, GitHub (opens in a new tab), Public repository on … (24 focusable in total)
elements with positive tabindex: 0
```

## T-18 — colour contrast (computed from `:root` in `src/css/style.css`)

```
15.59  text on bg            6.92  muted on bg           7.41  muted on white
 7.00  accent on bg           7.50  accent on white        7.50  white on accent
10.54  white on accent-strong 9.02  accent-strong on accent-soft
 6.57  error on white        14.30  muted on accent-soft (nav hover)
```

## T-19, T-20 — privacy

```
deployed: "/", "/locales/kk.js", "/locales/ru.js" contain "__test": false   (deployedUpToDate: false)
src: grep -c "__test" → src/index.html 1, src/locales/kk.js 1, src/locales/ru.js 1
```

## T-21, T-22 — translation data missing (local copy on port 8138)

Copy of `src/` with `locales/kk.js` removed. Browser languages: `["ru", "en-US", "kk"]`.

```
first load (nothing saved) → lang "ru"
click KK → { lang: "ru", h: "Образование", pressed: kk:false ru:true en:false, saved: null }
click EN → { lang: "en", h: "Education" }
localStorage.lang = "kk", reload → { lang: "ru", saved: "kk", title in Russian, form error "Пожалуйста, укажите имя." }
```

Then `locales/ru.js` was removed as well (no dictionary can be loaded):

```
reload → { lang: "en", title: "Zhanat Rishat — Information Systems student at KBTU", h: "Education",
           emptyVisible: 0, sections: 8 }
click RU → lang stays "en"
invalid form → "Please enter your name."
nav "Contact" → hash "#contact"
console: only "Failed to load resource: 404" for the missing files
```

## T-23 — not-found page (deployed)

```
fetch /no-such-page-t6 → 404, trilingual text present
page: "Бет табылмады", "Страница не найдена", "Page not found", three links to "/"
```

Screenshot: `screenshots/t23-404-deployed.jpg`.

## T-24, T-25 — HTTPS, assets, headers (deployed)

```
open http://24b031775.freedev.app/ → final URL https://24b031775.freedev.app/
/ → 200 text/html; charset=utf-8; http:// references in the page: 0
/css/style.css 200 text/css; charset=utf-8          /js/i18n.js 200 application/javascript; charset=utf-8
/js/main.js 200 application/javascript; …           /locales/kk.js 200 …   /locales/ru.js 200 …
/favicon.svg 200 image/svg+xml; charset=utf-8
content-security-policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self';
                         connect-src 'self'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; object-src 'none'
x-content-type-options: nosniff
referrer-policy: strict-origin-when-cross-origin
permissions-policy: camera=(), microphone=(), geolocation=()
```

## T-26, T-27, T-28 — automated and static checks (local)

```
python tests/check_site.py → … PASS .htaccess routes 404 to 404.html / 0 failure(s)
node --check src/js/i18n.js, src/js/main.js, src/locales/kk.js, src/locales/ru.js → OK
git log -p --all | grep -iE "password|passwd|api[_-]?key|secret|token|ftp(user|pass)|BEGIN (RSA|OPENSSH)"
  → only rule text in AGENTS.md and docs (e.g. "Never commit passwords, API keys, tokens…"); no values
grep -nE "=>|\blet |\bconst |`" src/js/*.js src/locales/*.js → no matches (ES5 syntax only)
```

## T-29 — console (deployed)

```
[warn] Mixed Content: The page at 'https://24b031775.freedev.app/' was loaded over a secure connection,
       but contains a form that targets an insecure endpoint 'mailto:r_zhanat@kbtu.kz'. …
errors: none
```

## T-34 … T-39 — re-tests after the refactoring (local copy, 2026-12-06)

```
T-39 first reload (index.html new, main.js from cache): aria-label "KK — Қазақша" present, form action null,
     submit disabled: true, --header-offset not set  → old cached main.js
     after adding ?v=2: scripts ["locales/kk.js?v=2", "locales/ru.js?v=2", "js/i18n.js?v=2", "js/main.js?v=2"],
     submit disabled: false, --header-offset "89px" (RU, 1024 px)
T-36 1024x768: ru {header 89, offset 89px}, en {65, 65px}, kk {89, 89px}, en {65, 65px}
     RU Education: headerBottom 89, sectionTop 97, h2Top 137
T-34 812x375: navTop 64, navBottom 374, scrollable true, Privacy visible after menu scroll: true,
     after link: expanded "false", hash "#privacy"; 375x812: scrollWidth 375 in kk, ru, en
T-35 375x812, keyboard: Enter on menu → focus "About", :focus-visible true, outline "solid 2.4px";
     Tab → "Education"; Escape → focus on data-testid="menu", expanded "false"
T-37 form attributes: action null, method null, enctype null, submit disabled false
     invalid: 3 errors, focus "cf-name"; valid: status "" immediately, full text after 250 ms;
     second submit: "" immediately, text after 250 ms; console: no messages
T-38 privacy text ends: kk "… жобаларым, жоспарларым, оқу поштам және GitHub профилім."
     ru "… проекты, планы, учебная почта и профиль GitHub."  en "… projects, plans, study e-mail address and GitHub profile."
```

## T-40 … T-42 — deployed site after the second upload (2026-12-06)

The new files were uploaded one by one with the File Manager's "Files" option, because "Zip & Extract" answered "Invalid response from server". The first page view in the test browser was an old cached copy of `index.html`, so the checks used `https://24b031775.freedev.app/?check=t6`.

```
server: "/" 200, links ?v=3: true, old form action: false, new intro: true
        assets ?v=3: style.css, i18n.js, main.js, kk.js, ru.js → 200 with charset=utf-8; favicon.svg 200
        strict-transport-security: max-age=86400
        content-security-policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self';
                                 connect-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'; object-src 'none'
page:   scripts [locales/kk.js?v=3, locales/ru.js?v=3, js/i18n.js?v=3, js/main.js?v=3]; submit enabled; form action null
        labels ["KK — Қазақша", "RU — Русский", "EN — English"]
        kk: lang kk, intro "Маған математика мен деректердің…", __test sentence true, ends "…оқу поштам және GitHub профилім.", offset 89px
        ru: lang ru, intro "Мне интересно, как математика и данные…", __test sentence true, ends "…учебная почта и профиль GitHub.", offset 89px
        en: lang en, intro "I am interested in how mathematics and data…", __test sentence true, ends "…study e-mail address and GitHub profile.", offset 65px
        form: invalid → 3 errors; valid → status "Your e-mail program has been opened…"
        cookies ["__test"], localStorage ["lang"]
        console: no messages from this page load (older entries were from earlier loads of the old version)
375x812: kk/ru/en scrollWidth 375, 0 overflowing; language buttons visible; menu → focus "About"; Escape → focus on menu button
812x375: menu bottom 374, scrollable, Privacy reachable
http://24b031775.freedev.app/no-such-page-t6 → https://…/no-such-page-t6, HTTP 404, stylesheet /css/style.css?v=3 applied, 3 links to "/"
```

## T-43, T-44 — local re-tests after the CSS polish pass (?v=4)

```
375x812, http://localhost:8137/?r=5
kk/ru/en: scrollWidth 375 = clientWidth 375, html lang kk/ru/en, header 65 px
RU: menu button → aria-expanded true, document.activeElement "Обо мне"
empty form → Send: disabled=false, 3 field errors visible, 3 aria-invalid, focus #cf-name
console (errors only): no messages
1280x800 EN: hero, numbered subjects 01…06, project cards, form – visual check by screenshot
1024x768 RU: header 89 px, --header-offset 89px, scrollWidth 1009 = clientWidth 1009
/404.html at 660 px: padding-top was 0 (D-09); after the fix (.container.not-found) padding-top 64px
python tests/check_site.py → 0 failure(s)
```

## T-45 — local re-test with the hero globe (?v=5)

```
375x812: scrollWidth kk 375, ru 375, en 375; canvas.hero-globe is-ready, clientWidth 320 (CSS max-width later set to 17rem)
1280x800 EN: canvas clientWidth 416, backing store 520 (devicePixelRatio 1.25); marker on Almaty visible
1024x768 RU: header 89 px, --header-offset 89px, scrollWidth 1009 = clientWidth 1009, globe 416 px
console (errors only): one 404 from an earlier manual request to /missing-page, none from these loads
node --check src/js/globe.js → OK; python tests/check_site.py → 0 failure(s)
```

## T-46 — globe as a background layer of the intro

```
1280x800 EN: scrollWidth 1265 = clientWidth 1265; globe behind the hero on the right, clipped by .intro, faded by mask
375x812: scrollWidth kk 375, ru 375, en 375; globe centred under the buttons, opacity 0.55
python tests/check_site.py → 0 failure(s); node --check src/js/globe.js → OK
```

## T-47 — deployed site after the third upload

```
https://24b031775.freedev.app/?check=t47b (375x812)
assets: css/style.css?v=5 locales/kk.js?v=5 locales/ru.js?v=5 js/i18n.js?v=5 js/main.js?v=5 js/globe.js?v=5
#hero-globe.is-ready: true
first measurement: scrollWidth 1936, eyebrow uppercase → old stylesheet applied
/css/style.css?v=5 in the test browser: 11,307 chars (old copy cached before the upload)
/css/style.css?nocache=777: 15,182 chars, contains .hero-globe → server has the new file
stylesheet swapped to css/style.css?fresh=t47 →
  kk/ru/en scrollWidth 375 = clientWidth 375; header 65 px
  #subjects .card::before content: counter(subject, decimal-leading-zero); .eyebrow text-transform: none
  globe position absolute, 416 px wide, clipped by .intro
menu → focus "About"; Escape → focus on menu button; empty form → 3 errors; button enabled
cookies: __test only; localStorage: lang only
1280x800 RU: scrollWidth 1265 = clientWidth 1265, header 65 px, --header-offset 65px, globe 544 px, opacity 0.75
```
