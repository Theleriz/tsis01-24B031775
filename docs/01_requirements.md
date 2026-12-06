# T1. Requirements baseline and Agile plan

Version: 0.3 (AC-09 reworded after testing in T6)
Date: 2026-12-05
Machine-readable list: [`requirements.csv`](requirements.csv) — this document and the CSV must say the same thing.

## 1. Product vision

A personal, three-language (Kazakh / Russian / English) website that introduces me as a KBTU student:
education, completed subjects, activities, projects and future plans, with a safe way to get in touch.
The site is static, published on a free InfinityFree subdomain over HTTPS, and built through a documented
AI-assisted (vibe-coding) workflow.

## 2. Target audience and user goals

| Audience | What they want from the site |
|---|---|
| Course instructor / grader | Check that all required content is present, truthful and available in kk / ru / en; verify the engineering evidence. |
| Internship recruiters and potential employers | Quickly understand my major, skills and projects; open project links; contact me. |
| Classmates and project collaborators | See my interests and projects; find a professional contact link. |
| Admission committees / scholarship programmes (future study) | Read my education history, achievements (if any) and study plans. |
| Any visitor on a phone | Read everything on a small screen without horizontal scrolling. |
| Visitors using a keyboard or screen reader | Navigate and read every section without a mouse. |

## 3. Scope

### In scope
- One public website with eight content blocks: intro, education, subjects, activities, projects, plans, contact, privacy.
- Full Kazakh, Russian and English versions of all text, navigation labels, buttons, validation messages and page metadata.
- Language switcher available on every main page; the chosen language is remembered.
- Responsive layout for mobile (from 320 px) and desktop.
- Contact form with client-side validation that opens the visitor's own e-mail client (no data is stored or sent to a server), plus professional links.
- Short privacy statement.
- Light animations that respect the visitor's "reduce motion" setting.
- Deployment to an InfinityFree free subdomain over HTTPS.

### Out of scope (exclusions)
- Authentication, login, private or restricted areas (`has_auth: false`).
- Server-side code (PHP) and databases — not needed without authentication or stored data.
- Storing, logging or forwarding contact-form submissions.
- Blog, CMS, comments, analytics, advertising, tracking cookies.
- Paid hosting, paid domain, paid subscriptions of any vibe-coding platform.
- Phone number, home address, grades, ID numbers, scanned documents, private photos, photos of other people without their permission.
- Languages beyond kk / ru / en (optional future improvement).

## 4. Constraints

| ID | Constraint |
|---|---|
| C-01 | Deadline: 2026-12-06 23:59 (UTC+5). Only the commit tagged `v1.0` is graded. |
| C-02 | Hosting: InfinityFree free plan; files are uploaded to `htdocs` via File Manager or FTP; no build server. |
| C-03 | Only free tools and free tiers; nothing is purchased. |
| C-04 | The repository is public: no secrets, credentials or private data anywhere in the history. |
| C-05 | Automated checks require: `data-testid="lang-kk"/"lang-ru"/"lang-en"` (and `"menu"` if in a mobile menu), `<html lang>` updated on switch, `data-section` markers, `<meta charset="utf-8">`, viewport meta, meaningful `<title>`, `alt` on every image, no horizontal scroll at 375 px, no `http://` assets, no broken links. |
| C-06 | Repository layout and file formats follow the course Submission Guide exactly. |
| C-07 | Individual work; all content must be truthful; I am responsible for every line. |

## 5. Assumptions

- All personal facts (name, major, school, subjects, activities, projects, plans, links) are provided and checked by me; the AI assistant does not invent them.
- Machine translation may help, but I review every Kazakh, Russian and English text myself.
- Visitors use a current version of Chrome, Firefox, Safari or Edge.

## 6. Functional requirements

| ID | Requirement | Priority | Iteration |
|---|---|---|---|
| FR-01 | Every main page shows a language switcher with KK, RU and EN buttons (`data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"`). | high | 1 |
| FR-02 | Selecting a language changes all visible text, navigation labels, buttons, form labels, validation messages, `alt` texts, `<title>`, meta description and the `<html lang>` attribute (`kk`, `ru`, `en`) without a full page reload. | high | 1 |
| FR-03 | The selected language is remembered (local storage) and applied on the next visit; on a first visit the browser language is used if it is kk, ru or en, otherwise English. | medium | 2 |
| FR-04 | The intro block (`data-section="intro"`) shows my name, a short introduction and my current status as a KBTU student. | high | 1 |
| FR-05 | The education block (`data-section="education"`) shows KBTU, my major and my previous high school. | high | 1 |
| FR-06 | The subjects block (`data-section="subjects"`) lists completed subjects or a selected learning portfolio, each with an accurate short description. | high | 1 |
| FR-07 | The activities block (`data-section="activities"`) presents hobbies and extracurricular activities, and achievements only when real ones exist (none are invented). | high | 1 |
| FR-08 | The projects block (`data-section="projects"`) presents projects or evidence of skills; external links are included only when safe to publish and open over HTTPS. | high | 1 |
| FR-09 | The plans block (`data-section="plans"`) describes future study or career plans. | high | 1 |
| FR-10 | The contact block (`data-section="contact"`) offers professional links and a form (name, e-mail, message) with client-side validation; a valid form opens the visitor's e-mail client with a prefilled message; nothing is stored or sent to a server. | high | 2 |
| FR-11 | The privacy block (`data-section="privacy"`) states what personal data is published, that no cookies or trackers are used and that form data is not stored. | medium | 2 |
| FR-12 | A main navigation menu links to every content block; on narrow screens the links collapse behind a menu button (`data-testid="menu"`) while the language switcher stays visible. | high | 1 |
| FR-13 | If translations fail to load, the page still shows complete content in the default language, and a missing page shows a friendly "not found" page with a link back to the home page. | medium | 2 |

## 7. Non-functional requirements

| ID | Category | Requirement | Priority | Iteration |
|---|---|---|---|---|
| NFR-01 | Responsiveness | The layout works from 320 px to 1920 px width; at 375 px there is no horizontal scrolling and text is readable without zooming. | high | 1 |
| NFR-02 | Usability | Any content block is reachable in at most two clicks or taps from anywhere on the site; switching language takes one click and keeps the visitor on the same block. | medium | 2 |
| NFR-03 | Accessibility | Target WCAG 2.1 AA: semantic landmarks and headings, `alt` text on every image, text contrast at least 4.5:1, visible keyboard focus, full keyboard operation, a skip link, and animations disabled under `prefers-reduced-motion`; Lighthouse Accessibility score at least 90. | high | 2 |
| NFR-04 | Privacy | No phone number, home address, grades, ID numbers, documents or private photos are published or committed; no cookies, analytics or third-party trackers; contact-form data never leaves the visitor's device except through their own e-mail client. | high | 1 |
| NFR-05 | Security | The site is served only over HTTPS with no `http://` assets; no secrets in the repository or its history; form input is validated and length-limited; dynamic text is inserted as text, never as HTML. | high | 1 |
| NFR-06 | Performance | Lighthouse Performance score at least 85 on mobile; total transfer size of the home page at most 1.5 MB; images are compressed and below-the-fold images are lazy-loaded. | medium | 2 |
| NFR-07 | Maintainability | Content is separated from presentation: all translatable strings are stored in one place per language, styles in CSS files, behaviour in JS files; no unused code or placeholder text; README.md and AGENTS.md describe structure, commands and conventions. | medium | 1 |
| NFR-08 | Compatibility | The site works in the current versions of Chrome, Firefox, Edge and Safari (desktop and mobile). | medium | 2 |
| NFR-09 | Localisation | All files are UTF-8; Kazakh letters (ә ғ қ ң ө ұ ү һ і) and Cyrillic text display correctly on the deployed site. | high | 1 |

## 8. User stories and acceptance criteria

**US-01** (FR-01, FR-02) — As a Kazakh-, Russian- or English-speaking visitor, I want to switch the site to my language so that I can read all content comfortably.
- **AC-01** Given any main page in English, When I press KK, Then all visible text, the page title and the meta description are in Kazakh and `<html lang="kk">`.
- **AC-02** Given the site in Kazakh, When I press RU and then EN, Then the whole page switches to Russian (`lang="ru"`) and then to English (`lang="en"`) with no untranslated strings.

**US-02** (FR-03) — As a returning visitor, I want the site to remember my language so that I do not have to choose it again.
- **AC-03** Given I selected RU and closed the tab, When I open the site again, Then it opens in Russian.

**US-03** (FR-04, FR-05) — As an instructor or admission committee member, I want to see who the student is and where they study so that I can check the required facts quickly.
- **AC-04** Given I open the home page, When it loads, Then I see the student's name, a short introduction and the language switcher without scrolling.
- **AC-05** Given the navigation menu, When I select "Education", Then I reach a block showing KBTU, the major and the previous high school.

**US-04** (FR-06, FR-09) — As an instructor, I want to see completed subjects and future plans so that I can understand the student's learning path.
- **AC-06** Given the subjects block, When I read it in any language, Then every listed subject has a name and a short accurate description in that language.
- **AC-07** Given the plans block, When I open it, Then I see the student's future study or career plans in the selected language.

**US-05** (FR-07, FR-08) — As a recruiter, I want to see projects and activities (and achievements, if any) with working links so that I can assess the student's skills.
- **AC-08** Given the projects block, When I activate a project link, Then it opens an HTTPS page in a new tab and no link returns an error.
- **AC-09** Given the activities block, When I open it, Then hobbies and extracurricular activities (and achievements, if any) are listed in the selected language, and no achievement is shown that the student did not supply.

**US-06** (FR-10) — As a visitor, I want to contact the student through a simple form so that I can reach them without seeing private details like a phone number.
- **AC-10** Given the contact form with an empty name or an invalid e-mail, When I press Send, Then an error message in the current language appears next to each invalid field and nothing is sent.
- **AC-11** Given all fields are valid, When I press Send, Then my e-mail client opens with the recipient, subject and my message prefilled.

**US-07** (FR-12, NFR-01) — As a mobile visitor, I want the site to fit my phone so that I can read and navigate it easily.
- **AC-12** Given a 375 px wide screen, When I open and scroll the site, Then there is no horizontal scrolling, the language buttons stay visible in the header and the menu button reveals the navigation.

**US-08** (NFR-03) — As a keyboard or screen-reader user, I want accessible navigation so that I can use the whole site without a mouse.
- **AC-13** Given I use only the keyboard, When I press Tab through the page, Then every link, button and form field receives a visible focus in a logical order and a skip link to the main content is available.
- **AC-14** Given any image on the site, When I inspect it, Then it has meaningful `alt` text in the current language (or empty `alt` if purely decorative).

**US-09** (FR-11, NFR-04) — As a privacy-conscious visitor, I want to know what data the site collects so that I can trust it.
- **AC-15** Given the privacy block, When I read it, Then it states that the site uses no tracking or analytics, stores only the language choice in the browser and does not store form data, and the browser developer tools show no cookies set by the site's own code (any technical cookie of the hosting provider is disclosed).

**US-10** (FR-13) — As a visitor on a poor connection or a wrong URL, I want the site to fail gracefully so that I never see a blank or broken page.
- **AC-16** Given the translation data cannot be loaded, When the page opens, Then all content is shown in the default language and the page remains usable.
- **AC-17** Given a non-existent URL on the site, When I open it, Then a "not found" page with a link to the home page is shown.

## 9. Prioritised backlog and iterations

Priority uses MoSCoW (Must / Should / Could). Iteration 1 delivers a working, deployable prototype; iteration 2 completes quality, accessibility and polish.

| # | Item | Covers | MoSCoW | Iteration |
|---|---|---|---|---|
| B-01 | Page skeleton with all eight `data-section` blocks, semantic HTML, meta tags | FR-04…FR-09, NFR-07 | Must | 1 |
| B-02 | Real content for all blocks in English (supplied and checked by me) | FR-04…FR-09 | Must | 1 |
| B-03 | Kazakh and Russian translations, reviewed by me | FR-02, NFR-09 | Must | 1 |
| B-04 | Language switcher, `<html lang>` and metadata switching | FR-01, FR-02 | Must | 1 |
| B-05 | Responsive layout and mobile menu | FR-12, NFR-01 | Must | 1 |
| B-06 | First upload to InfinityFree over HTTPS (prototype) | NFR-05, NFR-09 | Must | 1 |
| B-07 | Contact form with validation messages in three languages | FR-10 | Must | 2 |
| B-08 | Privacy statement | FR-11, NFR-04 | Must | 2 |
| B-09 | Remember language, browser-language default | FR-03 | Should | 2 |
| B-10 | Accessibility pass: focus, skip link, contrast, reduced motion | NFR-03 | Should | 2 |
| B-11 | Graceful failure and 404 page | FR-13 | Should | 2 |
| B-12 | Performance pass: image compression, lazy loading | NFR-06 | Should | 2 |
| B-13 | Cross-browser check | NFR-08 | Should | 2 |
| B-14 | Subtle animations | — | Could | 2 |

| Iteration | Planned dates | Goal | Ends with |
|---|---|---|---|
| 1 | 2026-12-05 | Deployable prototype with all required content in three languages | Checkpoint #02 (design) and #03 (prototype) |
| 2 | 2026-12-05 – 2026-12-06 | Contact, privacy, accessibility, robustness, tests, agentic review, final deployment | Checkpoint #04 (quality) and #05 (launch), tag `v1.0` |

## 10. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| RISK-01 | Deadline is very close (2026-12-06) | high | high | Strict backlog order (Must first); deploy a prototype at the end of iteration 1. |
| RISK-02 | InfinityFree is slow, temporarily unreachable or the SSL certificate takes time to issue | medium | high | Register hosting and request SSL early; keep the full source in GitHub; record limitations in `04_Demo.txt`. |
| RISK-03 | Kazakh or Russian translation is incomplete or misleading | medium | high | Review every string myself; test that no key is missing in any language. |
| RISK-04 | Oversharing personal data | medium | high | Classify every detail in T2 (public / private / omitted) before publishing. |
| RISK-05 | Secrets or private files committed to the public repository | low | high | No secrets are needed; check `git log` and files before tagging. |
| RISK-06 | AI-generated text contains fabricated or exaggerated claims | medium | medium | Every fact comes from me; review all generated text before commit. |
| RISK-07 | Copyright problems with photos, icons or fonts | low | medium | Use only my own photos or openly licensed assets; record them in LICENSES.md. |
| RISK-08 | Layout breaks on small screens or in one browser | medium | medium | Test at 375 px and in several browsers (NFR-01, NFR-08). |
| RISK-09 | The published e-mail address attracts spam | medium | low | Use a separate study/professional e-mail address, not a personal one. |

## 11. Change log

| Date | Version | Change | Reason |
|---|---|---|---|
| 2026-12-05 | 0.1 | Initial requirements baseline drafted with an AI assistant (Claude Code) from the assignment slides and the Submission Guide. | Start of T1. |
| 2026-12-06 | 0.2 | FR-12 and AC-12: language buttons stay visible on mobile instead of being hidden in the menu. AC-15: privacy check limited to cookies set by the site's own code; hosting cookies are disclosed; the language choice in localStorage is mentioned. | Design work in T3: one-tap language switching on phones (AC-04); InfinityFree's free plan may set its own anti-bot cookie that the site cannot control. |
| 2026-12-06 | 0.3 | FR-07, US-05 and AC-09: achievements are listed only if real ones exist ("if any"); the audience row is reworded to match. | Test T-08 in T6 failed: the old AC-09 required achievements, but I have none to report and the content rules forbid inventing them (F-03 in `02_content_privacy.md`). The requirement, not the content, was wrong. |

Changes after each teacher supervision checkpoint are recorded here and in `08_checkpoints.md` only when the checkpoint actually took place.
