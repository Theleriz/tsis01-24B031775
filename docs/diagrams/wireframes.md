# Low-fidelity wireframes

Boxes show layout only; real text comes from the content inventory (T2). Both layouts contain the same eight blocks in the same order.

## Desktop (≥ 900 px)

```
+----------------------------------------------------------------------------------+
| [Skip to content]  (visible only on keyboard focus)                              |
+----------------------------------------------------------------------------------+
| Zhanat Rishat        Intro  Education  Subjects  Activities  Projects   [KK][RU][EN] |
|                      Plans  Contact                          (sticky header)      |
+----------------------------------------------------------------------------------+
|                                                                                  |
|  INTRO  (data-section="intro")                                                    |
|  +----------------------------------------------------------------------------+  |
|  |  Zhanat Rishat                                                   (H1)      |  |
|  |  3rd-year Information Systems student at KBTU                              |  |
|  |  Short introduction paragraph (2-3 lines)                                  |  |
|  |  [ Contact me ]   [ GitHub ↗ ]                                             |  |
|  +----------------------------------------------------------------------------+  |
|                                                                                  |
|  EDUCATION                                  SUBJECTS                              |
|  +---------------------------------+        +----------------+ +----------------+ |
|  | ● KBTU - Information Systems    |        | Linear Algebra | | Algorithms and | |
|  |   3rd year                      |        | short text     | | Data Structures| |
|  | │                               |        +----------------+ +----------------+ |
|  | ● Zhanatalap secondary school   |        | Statistics     | | Intro to ML    | |
|  |   Zhanatalap village            |        +----------------+ +----------------+ |
|  +---------------------------------+        | Web Dev        | | IT Infra &     | |
|  (vertical timeline)                        |                | | Networks       | |
|                                             +----------------+ +----------------+ |
|                                             (2-column card grid)                  |
|  ACTIVITIES                                                                      |
|  +--------------------------+  +--------------------------+                      |
|  | Hobbies                  |  | Beyond studies           |                      |
|  | guitar · boxing · hiking |  | KazNU lab · volunteering |                      |
|  +--------------------------+  | · KBTU research project  |                      |
|                                +--------------------------+                      |
|  PROJECTS                                                                        |
|  +------------------------------------+  +------------------------------------+  |
|  | TaskBoot                           |  | OpenCapClone                       |  |
|  | description, "work in progress"    |  | team research project, description |  |
|  | [TypeScript] [C#] [.NET]           |  | [Python] [Computer vision]         |  |
|  | [ Repository ↗ ]                   |  | [ Repository ↗ ]                   |  |
|  +------------------------------------+  +------------------------------------+  |
|                                                                                  |
|  PLANS                                                                           |
|  +----------------------------------------------------------------------------+  |
|  | Career goal: international medtech specialist - short paragraph            |  |
|  +----------------------------------------------------------------------------+  |
|                                                                                  |
|  CONTACT                                                                         |
|  +-------------------------------------+   +----------------------------------+  |
|  | Name     [_____________________]    |   | E-mail: r_zhanat@kbtu.kz         |  |
|  |          error message here         |   | GitHub: github.com/Theleriz ↗    |  |
|  | E-mail   [_____________________]    |   +----------------------------------+  |
|  | Message  [_____________________]    |                                         |
|  |          [_____________________]    |                                         |
|  | [ Send ]   status text              |                                         |
|  +-------------------------------------+                                         |
|                                                                                  |
|  PRIVACY                                                                         |
|  Short privacy statement (3-4 lines)                                             |
+----------------------------------------------------------------------------------+
| © 2026 Zhanat Rishat · Privacy                                         (footer)   |
+----------------------------------------------------------------------------------+
```

## Mobile (375 px)

Closed menu:

```
+-----------------------------------+
| Zhanat Rishat  [KK][RU][EN] [≡]   |  ← sticky header; [≡] = data-testid="menu"
+-----------------------------------+
| INTRO                             |
| Zhanat Rishat                     |
| 3rd-year Information Systems      |
| student at KBTU                   |
| Short introduction                |
| [ Contact me ]                    |
| [ GitHub ↗   ]                    |
+-----------------------------------+
| EDUCATION                         |
| ● KBTU - Information Systems      |
| ● Zhanatalap secondary school     |
+-----------------------------------+
| SUBJECTS                          |
| +-------------------------------+ |
| | Linear Algebra for Engineers  | |
| | short text                    | |
| +-------------------------------+ |
| | Algorithms and Data Structures| |
| +-------------------------------+ |
|   ... (one card per row)          |
+-----------------------------------+
| ACTIVITIES  (stacked)             |
| PROJECTS    (one card per row)    |
| PLANS                             |
| CONTACT     (form full width,     |
|              links below)         |
| PRIVACY                           |
+-----------------------------------+
| © 2026 Zhanat Rishat · Privacy    |
+-----------------------------------+
```

Open menu (after tapping [≡]):

```
+-----------------------------------+
| Zhanat Rishat  [KK][RU][EN] [✕]   |
+-----------------------------------+
|  Intro                            |
|  Education                        |
|  Subjects                         |
|  Activities                       |
|  Projects                         |
|  Plans                            |
|  Contact                          |
|  Privacy                          |
+-----------------------------------+
| (page content underneath)         |
```

Layout rules: no fixed widths wider than the screen; long Kazakh and Russian words wrap; tap targets at least 44 × 44 px; no horizontal scrolling at 375 px (NFR-01, AC-12).
