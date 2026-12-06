# Supervision checkpoints

**No checkpoint meeting with the teacher took place.** I did the project on my own, mostly on 2026-12-06 (the requirements draft started on 2026-12-05). I had no supervised reviews and no feedback from the teacher during the work.

So that the course's five checkpoints are still traceable, each row below records a **self-check**:
- what the checkpoint asks for;
- what was ready, and at which commit;
- what I checked myself and what was still open.

The times are commit times (UTC+5).

| Checkpoint | Asked for | Ready at | Self-check result | Open at that moment |
|---|---|---|---|---|
| #01 Requirements approval | Scope, public/private content, stories, criteria, backlog | `0e85a55` (18:45), `ed3a364` (18:45) | 13 FR, 9 NFR, 10 US, 17 AC with Given/When/Then; backlog B-01…B-14 in 2 iterations; risks; content inventory with public/omitted classification P-01…P-23 and fact checks F-01…F-04 | No teacher approval. AC-09 later proved wrong (achievements I do not have) and was reworded in v0.3 (`bdead16`) |
| #02 Design approval | Sitemap, wireframes, UML, architecture, multilingual plan | `a133580` (18:45) | Sitemap, two sequence diagrams, component diagram (Mermaid), desktop and mobile wireframes; architecture; five decisions with trade-offs; language-switching plan | No teacher approval. Mermaid rendering was checked only by reading the syntax. After the review, the design doc was out of date in five places (R-12) and was corrected in `823176d` |
| #03 Prototype review | First deployed or local version, repository structure, identified risks | `40a9e17` (local, 18:45), `7573138` (deployed, 19:09) | Site works locally and on https://24b031775.freedev.app; `check_site.py` 0 failures; repository follows the course structure; hosting risks found (anti-bot page, `__test` cookie) | No teacher review. The privacy text on the host was out of date until the second upload |
| #04 Quality review | Traceability, executed tests, defects, agentic review, corrections | `c877311` (20:34) … `823176d` (21:39) | Tests mapped to all AC-01…AC-17; defects D-01…D-08; agentic review R-01…R-12 with 8 accepted, 1 corrected, 3 rejected; fixes re-tested | No teacher review. The test with another person was done by me and recorded briefly, without times or per-task notes |
| #05 Launch review | Public URL, final evidence, reflection, short demonstration | `47e7add` (21:55) and the `v1.0` tag | Final version deployed and re-tested on the live site (T-40…T-42); launch evidence in `06_deployment.md`; reflection in `07_reflection.md` | No teacher review or demonstration has taken place so far. I am ready to demonstrate the site and explain the code and decisions when asked |

## What I would change

The checkpoints exist so that problems are caught early. Without them, two problems were found late:
- the wrong AC-09 wording;
- the outdated privacy text on the host.

Next time, I would show the requirements and the design to the teacher before generating code.
