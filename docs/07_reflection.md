# T8 — Reflection

> **How this text was written.** Because of the deadline, I asked the AI assistant to draft this reflection from the project record instead of answering questions myself (`ai/exchange-08.md`). It uses only facts recorded in `docs/` and `ai/`; I am responsible for it as submitted.

## From the first prompt to launch

The implementation prompt itself was short ("Да, к сайту"), because the context had been prepared first: requirements with 17 acceptance criteria (T1), a list of facts I allowed to publish with a privacy classification (T2), and an architecture with wireframes (T3). The first output already passed the static checks. What changed afterwards came from checking, not from new ideas:

- AC-09 asked for achievements, but I have none to list and inventing them is forbidden, so I reworded FR-07, US-05 and AC-09 to "achievements, if any" instead of filling the page with invented facts.
- The hosting turned out to set its own `__test` cookie, so the privacy text had to say so in all three languages.
- The agentic review added keyboard focus in the mobile menu, a scrollable menu in landscape, a header offset measured in JavaScript, HSTS and a stricter Content-Security-Policy, and a list of the personal data that is published.
- I removed the mention of algorithms from the intro sentence in all three languages.

## What I verified myself

I did not rely on the assistant's statements alone. The site was checked on my phone and in Firefox, the contact form was tried with my mail program, and I tested it together with another person. Every test result is in `docs/tests.csv` (47 runs); the two failures were fixed and re-tested (T-30, T-40). After the second upload the live site itself was re-checked (T-40…T-42), not only the local copy.

## What went wrong or surprised me

- The reviewer agent was useful but not always right. Its fix for the header height (R-05, option a) would have created a loop, because the same variable was also the header's minimum height; option b did not fit when measured. The accepted solution was a corrected version. Three suggestions were rejected with reasons.
- A stale browser cache combined the new page with the old script, so the Send button stayed disabled (D-08). Version strings on every asset fixed it, and the rule is now in `AGENTS.md`.
- The hosting file manager's "Zip & Extract" failed with "Invalid response from server", so the files had to be uploaded one by one.

## Remaining limitations

The free hosting has no uptime guarantee and needs JavaScript for its anti-bot check. The contact form only hands the message to a mail program, and a very long message may be cut. Without JavaScript the page is English only and the mobile menu does not open (R-10 was rejected deliberately). Automated tests ran in Chromium; other browsers were checked by hand without recording versions. If a dictionary fails to load, the user gets no message (D-05, accepted).

## Next improvement

The first things to address are the documented limitations: a visible message when a language file cannot be loaded (D-05) and a menu that works without JavaScript, if it can be done without a blocking script.

## What I learned

Most of the value came from the work around the code: written acceptance criteria, a privacy list, tests linked to criteria, and a review whose every finding had to be verified before it was accepted. The AI produced code quickly, but errors were found by measuring and testing — the review loop, the cached script, the hosting cookie. Next time I would test the deployed site in a fresh browser earlier and keep checkpoints with the teacher instead of only self-checks (`docs/08_checkpoints.md`).
