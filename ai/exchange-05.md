---
id: 5
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: testing
---
## Prompt summary

I asked the assistant to run the T6 tests. The prompt gave it the requirements file, the source folder, the automated check script and the public URL. It also named the test categories required by the task and the output format of `tests.csv`. It had to cover every acceptance criterion and report only tests that were really executed. Tests that only I can do (another person, Safari) had to be marked as pending.

## Exact prompt

```
Проведи тестирование сайта для T6. Контекст: требования и критерии AC-01…AC-17 в docs/requirements.csv, код в src/, автопроверки в tests/check_site.py, развёрнутый сайт https://24b031775.freedev.app. Выполни минимум 12 тестов по категориям из задания: навигация, переключение трёх языков, адаптивность (375 px и десктоп), ссылки, форма, доступность (клавиатура, alt, контраст), совместимость браузеров, обработка ошибок и проверки на развёрнутом сайте. Каждый AC должен быть покрыт хотя бы одним тестом. Запиши результаты в docs/tests.csv строго в формате гайда и опиши автоматические, ручные и security-проверки в docs/04_testing.md. Пиши только реально выполненные тесты; то, что можешь проверить только я (тест с другим человеком, Safari), отметь как ожидающее.
```

## Complete response

Intermediate messages written by the assistant during the exchange:

> Mobile and keyboard checks pass on the deployed site. Next I'm re-checking the 404 page and headers, then the translation-failure test.

> Running the translation-failure test (AC-16) on a local copy without `kk.js`; after that I write `tests.csv` and `04_testing.md`.

> Collecting the exact results of the earlier test runs from the session log so the test table cites only real outputs.

> Now the form errors in Russian at desktop width, and the 404 page.

> Screenshots are saved as evidence. One more round on the live site: external link attributes, whether the GitHub targets load, and what the valid form submit hands to the mail client.

> Now checking the activities block against AC-09 wording before writing the results files.

> Writing the raw test log first, then the CSV and the testing report.

> Fixing two wording points in the report: the design doc does not mention the no-JS menu limit, and the test protocol should not assume pronouns.

Final message of the exchange:

> Тестирование T6 готово. В `docs/tests.csv` 29 тестов: 27 PASS и 2 FAIL. Каждый критерий AC-01…AC-17 покрыт.
>
> **Где что лежит:**
> - `docs/evidence/t6-test-log.md` — сырые результаты;
> - `docs/evidence/screenshots/` — три новых скриншота;
> - `docs/04_testing.md` — отчёт: автоматические, ручные и security-проверки, трассируемость AC → тесты, дефекты;
> - `ai/exchange-05.md` — запись этого обмена.
>
> Всё закоммичено и отправлено на GitHub.
>
> **Два FAIL, оба настоящие:**
> - **T-19 (AC-15).** На хостинге лежит старый текст о приватности, без предложения про cookie `__test`. Исправление: перезалейте `index.html`, `locales/kk.js` и `locales/ru.js` (или весь `dist/site.zip`). После этого я повторю тест.
> - **T-08 (AC-09).** Критерий требует «достижения», а на сайте их нет: вы их не давали, а выдумывать нельзя. Нужно ваше решение. Вариант 1: переформулировать FR-07 и AC-09 на «достижения, если есть». Вариант 2: добавить реальное достижение.
>
> **Ещё найдено, кандидаты для рефакторинга:**
> - D-03: в консоли предупреждение Mixed Content. Причина: у формы `action="mailto:"`.
> - D-04: на 1024 px в KK и RU шапка переносится на две строки (89 px вместо 64). При переходе по меню разделы немного заходят под шапку.
>
> **Тест без словарей (AC-16).** Если не загрузился ни один словарь, сайт открывается на английском и полностью работает. Если пропал только `kk.js`, кнопка KK ничего не делает и ничего не сообщает. Это записано как допустимый недостаток.
>
> **Осталось сделать только вам** (раздел «Pending» в `04_testing.md`):
> 1. Тест с другим человеком. Протокол из 6 заданий и таблица для записи уже готовы. Участника записывайте как P1, без имени.
> 2. Проверка в Safari или на телефоне и в Firefox.
> 3. Отправка формы через настоящую почтовую программу (AC-11).
>
> Все браузерные тесты шли в одном движке: Chromium во встроенном браузере. Ширина 375 px была эмуляцией, а не реальным телефоном. Это указано в отчёте.

## Output used

- `docs/tests.csv`: 29 tests in the guide format.
- `docs/04_testing.md`: automated checks, manual and browser tests, traceability table, security and dependability review, defects D-01…D-07, pending items P-01…P-04 and a protocol for the test with another person.
- `docs/evidence/t6-test-log.md`: raw outputs of every test.
- Screenshots `t11-form-errors-ru.jpg`, `t14-mobile-375-kk-menu.jpg` and `t23-404-deployed.jpg` in `docs/evidence/screenshots/`.

## Problems found

- The deployed site still serves the old privacy text, so AC-15 fails there (D-01).
- AC-09 asks for achievements that do not exist (D-02). This is a requirement problem, not a code problem.
- A Mixed Content warning comes from the `mailto:` form action (D-03). The header is taller than `--header-h` at 1024 px in KK and RU (D-04).
- The first screenshot of the contact block was taken while the reveal animation was still running, so the text looked faded. The assistant took it again after the section's opacity reached 1.
- The assistant's context was automatically summarised partway through the exchange. To keep the test table limited to real results, it re-read the exact earlier outputs from the session log and did not rely on the summary.
- A draft line in `04_testing.md` claimed that `03_design.md` documents the no-JavaScript menu limitation. It does not, and the line was corrected before the commit.

## Changes made

- No site code was changed in this exchange. The defects are recorded for the review and refactoring steps.
- `.claude/launch.json` (not committed) briefly had a second server for the local copy without dictionaries. It was restored after T-21 and T-22.

## Verification sources

- Browser outputs listed in `docs/evidence/t6-test-log.md`: computed `lang`, title, meta and key coverage; `scrollWidth`; `aria-expanded`; focus order and outline; response status codes and headers; cookies and `localStorage`; console messages.
- `python tests/check_site.py` → `0 failure(s)`; `node --check` OK for four files.
- CSV check: all 17 AC IDs present, results only PASS or FAIL, every evidence path exists.
