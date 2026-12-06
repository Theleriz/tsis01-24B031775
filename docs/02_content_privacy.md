# T2. Content, privacy and ethical review

Version: 0.2 (facts supplied by the student; texts in three languages are written during implementation)
Date: 2026-12-06
Related requirements: FR-04…FR-11, NFR-04, NFR-05, RISK-04, RISK-06, RISK-07, RISK-09 (see [01_requirements.md](01_requirements.md)).

## 1. Classification rules

Every personal detail gets exactly one class before it is written into the site or the repository.

| Class | Meaning | Where it may appear |
|---|---|---|
| **public** | Safe to publish; I am comfortable with anyone on the internet seeing it. | Website (all three languages), public repository. |
| **private** | True and useful, but not for the public internet. | Nowhere in this project (the site has no authenticated area, `has_auth: false`). |
| **omitted** | Not needed or forbidden by the assignment. | Nowhere. |

Rules applied:
- Assignment rule: no private identifiers, home address, phone number, grades or documents.
- Minimum necessary: publish only what serves a reader goal from section 2 of the requirements.
- Information or photos about another person are published only with that person's permission (recorded in section 4).
- Nothing in the "private" or "omitted" class is committed to the public repository, including screenshots and evidence files.

## 2. Personal detail classification

| # | Detail | Class | Reason |
|---|---|---|---|
| P-01 | Full name: Zhanat Rishat | public | Required to identify the site owner (FR-04). |
| P-02 | University: KBTU (Kazakh-British Technical University) | public | Required (FR-05). |
| P-03 | Major: Information Systems | public | Required (FR-05). |
| P-04 | Year of study: 3rd year | public | Helps readers understand my level; not an identifier. |
| P-05 | Previous high school: Zhanatalap secondary school, Zhanatalap village (KK: Жаңаталап, RU: Жанаталап) | public | Required (FR-05). School and village name only, no address. |
| P-06 | Six completed subjects with short descriptions (section 3) | public | Required (FR-06). Descriptions only, no grades. |
| P-07 | Hobbies: guitar, boxing, hiking | public | Required (FR-07). The friend I train with is not named. |
| P-08 | Extracurricular: work in a laboratory at KazNU (Al-Farabi Kazakh National University); volunteering at events; participation in a KBTU student research project | public | Required (FR-07). Described in text only; no certificates. Teammates and laboratory staff are not named. |
| P-09 | Projects: TaskBoot, OpenCapClone (public GitHub repositories) | public | Required (FR-08). Both links checked on 2026-12-06: public, open over HTTPS. |
| P-10 | Plans: build an international career as a medtech specialist | public | Required (FR-09). |
| P-11 | Study e-mail: r_zhanat@kbtu.kz | public | Contact method (FR-10). University address, not a personal one (RISK-09). |
| P-12 | GitHub profile: github.com/Theleriz | public | Professional link (FR-10). |
| P-13 | Profile photo | omitted | Not required by the assignment; omitting it removes the EXIF/GPS and image-reuse risks. Can be added later (own photo only, metadata removed). |
| P-14 | Student ID number | omitted on the site | Private identifier. Note: the course requires it in the repository name `tsis01-<StudentID>` and in `submission.json`; this is accepted as a course requirement and it is not repeated on the website. |
| P-15 | Date of birth / age | omitted | Not needed for any reader goal; identity-theft risk. |
| P-16 | Phone number | omitted | Forbidden by the assignment. |
| P-17 | Home address, dormitory room | omitted | Forbidden by the assignment. |
| P-18 | Grades, GPA, transcripts | omitted | Forbidden by the assignment. |
| P-19 | ID card, passport, IIN, diplomas, certificates (scans) | omitted | Forbidden by the assignment ("documents"). |
| P-20 | Private photos, photos of family or friends | omitted | No authenticated area; no consent needed if not used. |
| P-21 | Personal (non-study) e-mail, private social media | omitted | Not needed; reduces spam and profiling. |
| P-22 | Health, religion, political views, family details | omitted | Sensitive personal data; not relevant. |
| P-23 | Exact current location, daily schedule | omitted | Physical-safety risk. |

## 3. Content inventory (three languages)

Status: **pending** — facts not yet supplied; **draft** — EN written; **done** — EN, RU and KK written and reviewed by me.

| Block (`data-section`) | Content items | Source / owner | EN | RU | KK | Status |
|---|---|---|---|---|---|---|
| intro | Name (P-01); short introduction; 3rd-year Information Systems student at KBTU (P-03, P-04) | Me | | | | facts collected |
| education | KBTU, Information Systems (P-02, P-03); Zhanatalap secondary school, Zhanatalap village (P-05) | Me | | | | facts collected |
| subjects | Linear Algebra for Engineers; Algorithms and Data Structures; Statistics; Introduction to Machine Learning; Web Development; IT Infrastructure and Computer Networks — each with my own one-sentence description (P-06) | Me; subject names from my KBTU study plan | | | | facts collected |
| activities | Guitar, boxing, hiking (P-07); work in a KazNU laboratory, event volunteering, KBTU student research project (P-08) | Me | | | | facts collected |
| projects | TaskBoot — personal task and digital-workspace organiser, TypeScript web version and C#/.NET native Windows version, work in progress; OpenCapClone — KBTU student team research project on human activity recognition and motion capture with computer vision, Python; data stays on the user's device (P-09) | Me; public GitHub repositories | | | | facts collected |
| plans | International career as a medtech specialist (P-10) | Me | | | | facts collected |
| contact | Form labels, button, validation messages; r_zhanat@kbtu.kz (P-11); GitHub link (P-12) | Me | | | | facts collected |
| privacy | Privacy statement (section 7) | Me | draft | | | draft |
| site-wide | Navigation labels, page title, meta description, skip link, menu button, 404 page | Me | | | | pending |

Wording rules for the texts: my own facts, written neutrally; no grades; teammates, laboratory staff and the friend I box with are not named; "work in progress" stated honestly for TaskBoot.

### Fact checks before publishing

| ID | Item | Finding | Decision |
|---|---|---|---|
| F-01 | TaskBoot "open source" | The repository is public but has **no LICENSE file** (checked 2026-12-06 via the GitHub API). Without a license it is legally not open source and others may not reuse the code. | On the site: "public repository". Calling it open source only after I add a license (e.g. MIT) to the repository. |
| F-02 | OpenCapClone | Team project with other KBTU students; public repository, no LICENSE file. | Describe it as a team project and my participation; no teammate names; no license claim. |
| F-03 | Achievements | No awards or competition results were supplied. | The activities block presents real activities (laboratory work, volunteering, research project) and does not invent awards. |
| F-04 | Kazakh spelling of the school and village | "Жанаталап" was supplied in Russian spelling. | Confirmed by me on 2026-12-06: KK "Жаңаталап", RU "Жанаталап", EN "Zhanatalap". |
| F-05 | Laboratory | Initially supplied without a place. | Confirmed by me on 2026-12-06: a laboratory at KazNU. The laboratory's name and staff are not stated. |

## 4. Assets and external items

Every photo, icon, font, library or other external item is listed here and in `LICENSES.md`.

| ID | Item | Source | Owner | License | Used in |
|---|---|---|---|---|---|
| A-01 | Profile photo | Not used (P-13 omitted) | — | — | — |
| A-02 | Icons (menu, contact links) | To be decided in T3 (own inline SVG or an openly licensed set) | — | — | navigation, contact |
| A-03 | Fonts | To be decided in T3 (system fonts or self-hosted open-licensed fonts; no third-party font CDN, to avoid sending visitors' IP addresses to another service) | — | — | site-wide |

| A-04 | Links to TaskBoot and OpenCapClone repositories | github.com/Theleriz | Me (TaskBoot); me and KBTU teammates (OpenCapClone) | Linked only, no code copied; repositories have no license file | projects |

Permissions from other people: none needed at present — no other person is named or shown. OpenCapClone is mentioned as a team project without naming teammates; the repository is already public. If a person is ever named or shown, the person, the item and the date of their consent are recorded here.

## 5. Privacy and ethical risk assessment

| ID | Risk | Example in this project | Likelihood | Impact | Mitigation | Verified by |
|---|---|---|---|---|---|---|
| E-01 | **Oversharing** | Publishing the phone number, address, birth date, schedule, or a photo with GPS data in its EXIF. | medium | high | Classification table (section 2); remove EXIF from images; final review of the deployed site and the repository against P-14…P-23. | Test with a search of the repository and the site for omitted items before tagging `v1.0`. |
| E-02 | **Copyright** | Using an image from a web search, a copied template, icons or fonts without a license. | low | medium | Only my own photos and openly licensed assets; every item in section 4 and `LICENSES.md` with source, owner and license. | LICENSES.md review in T6. |
| E-03 | **False claims** | AI-generated text inventing an achievement, a skill level, a certificate or a project that does not exist, or exaggerating my role. | medium | high | Every fact comes from me; AI is used for wording and translation only; I read every sentence in all three languages and compare it with reality. | Content review in T6; corrections recorded in AI exchanges. |
| E-04 | **Bias in generated text** | Generic, stereotyped or overly promotional wording; gendered assumptions; weaker quality of Kazakh text produced by AI models; meaning drift between languages. | medium | medium | Neutral, factual wording; I review the Kazakh and Russian versions myself instead of trusting machine translation; consistent terminology across languages. | Translation review (T5); manual test with another person (T6). |
| E-05 | **Account security** | Takeover of the GitHub, InfinityFree or e-mail account; leaked FTP password in the repository or a screenshot. | low | high | Unique strong passwords and two-factor authentication on GitHub and e-mail; no credentials in files, commit history or screenshots; FTP details never committed; vibe-coding platform account also protected. | Repository secret check before tagging; screenshot review. |
| E-06 | **Spam and profiling via contact data** | Published e-mail harvested by bots. | medium | low | Separate study e-mail address; no phone number; contact form does not store data. | — |
| E-07 | **Data collection without consent** | Analytics, third-party fonts or embeds that set cookies or send visitor IPs elsewhere; the free hosting's own anti-bot cookie. | low | medium | No analytics, trackers, embeds or third-party CDNs; language choice kept only in localStorage; privacy statement describes this honestly, including any hosting cookie. | Browser developer tools: no cookies, no third-party requests (AC-15). |

## 6. Contact method

- **Chosen method:** a contact form (name, e-mail, message) with client-side validation in kk / ru / en. A valid form opens the visitor's own e-mail client with the message prefilled (`mailto:r_zhanat@kbtu.kz`). Nothing is stored on the server and no third-party form service is used. The GitHub profile link is shown next to the form.
- **Why it does not expose unnecessary personal data:** only the university e-mail address and the GitHub profile are published; no phone number, address or personal accounts.
- **Known limitation:** the e-mail address is visible in the page source, and visitors without a configured e-mail client cannot send the form directly — the address is shown as text so they can copy it.

## 7. Privacy statement (draft text for the `privacy` block, EN)

> This website is a personal study project. It does not use analytics or any tracking, and its own code sets no cookies. Your language choice is saved only in your browser (localStorage). The contact form does not store or send your data: it only opens your own e-mail program with your message. The personal information shown here is limited to what I chose to publish: my name, university, major and year of study, previous school, completed subjects, hobbies and activities, projects, plans, study e-mail address and GitHub profile.
>
> The free hosting provider (InfinityFree) sets one technical cookie (`__test`) for its protection against bots; this site does not use it.
>
> (Sentence added on 2026-12-06 after the cookie was observed on the deployed site. The list of published data was added on the same day after review finding R-09, as FR-11 requires.)

The Russian and Kazakh versions are written and reviewed by me before release.

## 8. Change log

| Date | Version | Change |
|---|---|---|
| 2026-12-06 | 0.1 | Classification rules, personal detail classification, inventory structure, risk assessment and contact method drafted with an AI assistant (Claude Code); content items pending student input. |
| 2026-12-06 | 0.2 | Real facts supplied by me added to the classification and inventory; profile photo omitted; project links checked; fact checks F-01…F-04 recorded (no license on project repositories, no invented achievements, Kazakh place-name spelling to confirm). |
| 2026-12-06 | 0.3 | Confirmed: Kazakh spelling "Жаңаталап", laboratory at KazNU, hobby "hiking". |
