# tsis01-24B031775 — personal website of Zhanat Rishat

A personal website in **Kazakh, Russian and English** about my studies at KBTU (Information Systems, 3rd year), completed subjects, activities, projects and plans. Built for TSIS #01 of the Software Engineering course through a documented AI-assisted (vibe-coding) workflow.

- Live site: https://24b031775.freedev.app (InfinityFree free subdomain, HTTPS)
- Release graded: tag `v1.0`
- AI tool: Claude Code (Claude desktop app), model Claude Opus 5.5 — see [`ai/`](ai/)

## Features

- One page with eight blocks: intro, education, subjects, activities, projects, plans, contact, privacy.
- Language switcher (KK / RU / EN) always visible; changes all text, `<title>`, meta description and `<html lang>`; remembers the choice in `localStorage`.
- Responsive from 320 px; mobile menu; no horizontal scrolling at 375 px.
- Contact form with validation messages in three languages; it opens the visitor's own e-mail program, nothing is stored.
- Accessible: semantic landmarks, skip link, keyboard focus, ARIA states, reduced-motion support.
- Static: no server code, no database, no external libraries, fonts or trackers.

## Repository structure

```
README.md            this file
AGENTS.md            instructions for AI coding agents
LICENSES.md          ownership and licenses of all content and assets
submission.json      submission metadata (course format)
src/                 website, uploaded to htdocs unchanged
  index.html         single page, English text inline, data-i18n keys
  404.html           trilingual not-found page
  .htaccess          HTTPS redirect, 404 page, security headers
  css/style.css      all styles
  js/i18n.js         language switching
  js/main.js         mobile menu, contact form, reveal animation
  js/globe.js        decorative dotted globe in the hero (canvas)
  locales/kk.js      Kazakh dictionary
  locales/ru.js      Russian dictionary
  favicon.svg
tests/check_site.py  automated static checks
docs/                requirements, privacy, design, testing, review, deployment, reflection
  diagrams/          Mermaid sources, sitemap, wireframes
  evidence/          initial prompt, first output, screenshots
ai/                  recorded AI exchanges (exchange-NN.md)
submission/          final PDF, TXT and PPTX files
```

## Commands

Run the site locally (Python 3):

```
python -m http.server 8137 --directory src
```

Then open http://localhost:8137.

Run the automated checks (markers, sections, UTF-8, links, translation keys):

```
python tests/check_site.py
```

Optional JavaScript syntax check (Node.js):

```
node --check src/js/i18n.js
node --check src/js/main.js
node --check src/js/globe.js
```

## Deployment

1. Log in to InfinityFree, open the hosting account → **File Manager** → `htdocs`.
2. Upload the **contents** of `src/` (including the hidden `.htaccess`) into `htdocs`.
3. Open the site with `https://`; check every language, the mobile layout, the form and a wrong URL (404).
4. Record the result in [`docs/06_deployment.md`](docs/06_deployment.md).

## Documentation

| Task | Document |
|---|---|
| T1 Requirements and Agile plan | [docs/01_requirements.md](docs/01_requirements.md), [docs/requirements.csv](docs/requirements.csv) |
| T2 Content, privacy and ethics | [docs/02_content_privacy.md](docs/02_content_privacy.md) |
| T3 Design and UML | [docs/03_design.md](docs/03_design.md), [docs/diagrams/](docs/diagrams/) |
| T4 Implementation evidence | [docs/evidence/initial-prompt.md](docs/evidence/initial-prompt.md) |
| T6 Testing | docs/04_testing.md, docs/tests.csv |
| T7 Agentic review | docs/05_ai_review.md, [ai/](ai/) |
| T8 Deployment and reflection | docs/06_deployment.md, docs/07_reflection.md |
| Checkpoints | docs/08_checkpoints.md |

## Acceptance criteria

The release is accepted when every acceptance criterion AC-01…AC-17 in [`docs/requirements.csv`](docs/requirements.csv) has a passing test in `docs/tests.csv`, `python tests/check_site.py` reports 0 failures, and the deployed site passes the same checks over HTTPS.

## License

See [LICENSES.md](LICENSES.md).
