# Initial implementation prompt and first usable output (T4)

- Date: 2026-12-06
- Tool: Claude Code (Claude desktop app, Code tab)
- Model: Claude Opus 5.5 (`claude-opus-5-5`)

## Exact initial prompt

The implementation was started in the same AI session in which the requirements (T1), content/privacy review (T2) and design (T3) had been written. After the assistant asked "Переходим к реализации сайта (T4/T5)?", the exact prompt was:

```
Да, к сайту
```

## Context the assistant worked from

The prompt is short because the context had already been engineered in the session:

- `docs/01_requirements.md`, `docs/requirements.csv` — FR-01…FR-13, NFR-01…NFR-09, US-01…US-10, AC-01…AC-17;
- `docs/02_content_privacy.md` — the real facts supplied by me and their classification (public / omitted);
- `docs/03_design.md` and `docs/diagrams/` — architecture, file layout, language-switching mechanism, design decisions D-01…D-05, wireframes;
- the course Submission Guide — required markers (`data-testid`, `data-section`, `<html lang>`, UTF-8, viewport, alt text, HTTPS).

## First usable output

[`first-output/`](first-output/) is a copy of `src/` as first produced in that exchange, after the assistant's own first local check:

- static check script `tests/check_site.py`: 0 failures (markers, sections, encodings, translation keys, links);
- `node --check` on all JavaScript files: no syntax errors;
- local browser check at `http://localhost:8137`: switching KK / RU / EN changed text, `<title>`, meta description and `<html lang>`; choice saved in localStorage; no horizontal scroll at 375 px; mobile menu opened; contact-form validation messages shown in Kazakh; no console errors; no cookies.

One change was made during that first check and is included in the snapshot: `scroll-margin-top` on form fields, so that a focused invalid field is not hidden under the sticky header.

Later changes are tracked in Git history and in `ai/exchange-NN.md`.
