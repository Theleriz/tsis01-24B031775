---
id: 9
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab), "unslop" design skill
model: Claude Opus 5.5 (claude-opus-5-5)
stage: design polish (CSS only)
---
## Prompt summary

After the launch I asked the assistant to improve the design of the whole site and remove typical AI-generated design patterns, using the "unslop" skill. The assistant first audited the site and proposed a direction, warned that any change would require re-testing, a new upload and moving the `v1.0` tag, and asked how far to go. I chose "CSS only, now".

## Exact prompt

```
/unslop:unslop make this whole site desing better, remove the AI patterns
```

Answer to the assistant's question ("How should the site's design be changed?"): `CSS only, now (Recommended)`.

## Complete response

Audit, as written by the assistant before any change:

> There's not much AI slop: no gradients, glows or emoji, and the palette was a deliberate choice (warm paper plus teal). That makes this a light pass that polishes what exists, without inventing a new style.
>
> - Accent overuse. Teal is on 8 kinds of element at once: buttons, the active language button, the eyebrow, the timeline labels and dots, the list bullets, the status badges and the links. Nothing stands out as a result.
> - Uppercase tracked label. The "HELLO, I AM" eyebrow is also the most common template greeting.
> - Weights. All headings are 700, and the many 600s make the page look heavy.
> - Pills everywhere. Both hero buttons and the "Work in progress" status badge use radius 999px.
> - A grid of equal cards. Subjects are 6 identical cards with shadows, which is the standard template look.
> - Off-grid spacing. Values like 0.55 rem, 0.15 rem and 0.35 rem fall outside the 4 px grid.
> - Every section fades in on scroll with its own `ease` curve at 0.5 s.
> - Empty hero. The hero is text only, with a large empty space on the right at desktop width.

Direction proposed by the assistant: precise, calm, a little warm; keep the existing paper background and teal; the projects block as the one detailed place; the KK · RU · EN switch as small monospace keys as the signature detail; system fonts only (AGENTS.md).

## Output used

- `src/css/style.css` rewritten in place (same selectors and behaviour, see `docs/03_design.md` §7.1).
- `src/index.html`, `src/404.html`: asset version strings raised to `?v=4` (AGENTS.md rule).

## Problems found

- The empty right side of the hero was not addressed: filling it would need new content or an image, which is outside "CSS only". Left as a suggestion.
- The local re-test found that the 404 page had no top padding on screens ≥ 640 px (D-09). This was a pre-existing bug, not caused by the pass; fixed with `.container.not-found`.

## Changes made

The CSS pass above and the D-09 fix. No text, translation key, markup or script changed.

## Verification sources

`python tests/check_site.py` (0 failures); browser re-tests T-43 and T-44 (`docs/tests.csv`, `docs/evidence/t6-test-log.md`); live re-tests after the upload are recorded as T-45.
