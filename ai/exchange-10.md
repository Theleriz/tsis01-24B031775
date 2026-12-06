---
id: 10
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: implementation (hero globe)
---
## Prompt summary

I pasted a generic integration prompt for a React "Globe" component (shadcn structure, Tailwind, TypeScript, the `cobe` npm package, Unsplash images). The assistant did not integrate it and explained why: the site has no React, npm or build step; AGENTS.md and design decision D-03 forbid frameworks, CDNs and dependencies; the CSP (`script-src 'self'`, `img-src 'self'`) would block external images; the component's markers sit on unrelated cities; and the deadline was close. I then asked whether the idea could be imitated.

## Exact prompt

```
okay can we imitate this idea?
```

## Complete response

The assistant's plan before writing code:

> Yes, this can be done within the site's rules: a dotted globe drawn on a `<canvas>` by a small script of our own in plain ES5. No React, no npm, no external requests, so the CSP stays as it is. It fills the empty right side of the hero, and the one teal marker sits on Almaty, where KBTU is.

No geographic dataset was available offline, so the assistant drew coarse continent outlines by hand (about 5–10° accuracy), rasterised them to a 2° land mask with a Python script, and embedded the run-length-encoded mask (1.5 KB) in `src/js/globe.js`.

## Output used

- `src/js/globe.js` (new): Fibonacci-lattice dots on land, white disc with a hairline, depth-faded dots, teal marker on Almaty; slow ±28° sway around Kazakhstan; static frame under `prefers-reduced-motion`; pauses off screen and in hidden tabs; `aria-hidden` canvas.
- `src/index.html`: `<canvas class="hero-globe">` at the end of the intro section, `js/globe.js` script, all asset links `?v=5`.
- `src/404.html`: `?v=5`.
- `src/css/style.css`: globe hidden until the script runs; two-column intro grid at ≥ 900 px; globe up to 17 rem on mobile.
- Documentation: `docs/03_design.md` §7.2 and §9, `AGENTS.md` and `README.md` repository maps.

## Follow-up prompt

After seeing the first version (a white globe in a separate column of the hero), I wrote:

```
i expect it will be as background effect
```

The assistant changed the globe into a background layer: no white disc, positioned behind the intro content, rising from the bottom edge of the intro and fading out with a mask, with lower opacity on mobile (`docs/03_design.md` §7.2). Re-tested as T-46.

## Problems found

- First render: dots too small and too light to read as a globe; the dots were made round, larger (R/72) and darker (`#4f4a42`), and the marker halo larger.
- On a 375 px screen the globe took 320 px of height; reduced to 17 rem.
- The land mask is approximate by design (hand-drawn outlines); small islands and inland seas other than the Caspian and Black Sea are missing.

## Changes made

The corrections above, before the commit.

## Verification sources

T-45 in `docs/tests.csv` and `docs/evidence/t6-test-log.md`; `node --check src/js/globe.js`; `python tests/check_site.py` (0 failures). Background version: T-46. Live re-test after the upload: T-47.
