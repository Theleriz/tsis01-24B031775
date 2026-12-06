---
id: 2
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: planning
---
## Prompt summary

Design stage (T3). After T2 was completed with my real facts, I confirmed that TaskBoot should be described as a "public repository" (not "open source", because it has no license) and asked the assistant to continue with the design. The context available to it: `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md` and the Submission Guide's rules for automated checks.

## Exact prompt

The prompt quoted the assistant's previous sentence and answered it, then gave the instruction ("ТЗ" was my typo for T3):

```
<!-- reply 1 -->
> «публичным репозиторием»

да


да мы можешь дальше преходить к ТЗ
```

## Complete response

Final message of the exchange:

> T3 (дизайн и UML) готов, кроме одной проверки: я не смог отрисовать диаграммы. Хотел открыть их в браузере через локальный файл, но это действие отклонила автоматическая проверка разрешений. Синтаксис Mermaid я проверил только вручную, ошибок не нашёл.
>
> Проверить диаграммы можно сами: вставьте содержимое каждого `.mmd` на mermaid.live. Если что-то не отрисуется, пришлите текст ошибки, и я поправлю. Ещё вариант — дать мне разрешение открыть локальный файл, тогда проверю сам.
>
> **Главный документ: docs/03_design.md**
> - **Архитектура:** статический сайт без сервера и без сборки. Содержимое `src/` загружается в `htdocs` как есть: `index.html`, `404.html`, `.htaccess`, `css/style.css`, `js/i18n.js`, `js/main.js`, `locales/kk.js`, `locales/ru.js`.
> - **Переключение языков:** английский текст лежит прямо в HTML. Он же служит запасным вариантом, если скрипты не загрузятся. Казахский и русский лежат в словарях. Текст вставляется только через `textContent`, при смене языка меняется `<html lang>`, а выбор сохраняется в `localStorage`.
> - **Навигация, хранение данных, настройка хостинга** (переадресация на HTTPS, страница 404, заголовки безопасности) и визуальный стиль.
> - **Пять дизайн-решений D-01…D-05**, у каждого описаны альтернативы и компромиссы (по заданию нужно минимум два). Решения: одна страница, способ хранения переводов, отказ от CSS-фреймворков и CDN, форма через `mailto`, отказ от авторизации.
> - Таблица связей «требование → элемент дизайна».
>
> **Диаграммы в docs/diagrams/:**
> - `sitemap.mmd` — карта сайта;
> - `sequence-language-switch.mmd` — UML-последовательность загрузки страницы и смены языка;
> - `sequence-contact-form.mmd` — UML-последовательность работы контактной формы;
> - `component.mmd` — диаграмма компонентов;
> - `wireframes.md` — вайрфреймы для десктопа, для мобильного на 375 px и для открытого меню.
>
> **Что изменилось в T1 и T2 после дизайна** (записано в журналы изменений как настоящая итерация):
> - На мобильном кнопки языков всегда видны в шапке и не прячутся в меню. Изменены FR-12 и AC-12.
> - На бесплатном тарифе InfinityFree хостинг может сам ставить технический анти-бот cookie, и сайт на это не влияет. Поэтому AC-15 и текст о приватности теперь говорят «код сайта не ставит cookie», а cookie хостинга, если он появится, нужно будет раскрыть. Это проверим после деплоя.
>
> **Время:** дедлайн сегодня в 23:59, а впереди самая объёмная часть: сайт, переводы на три языка, тесты, AI-ревью, деплой и PDF-файлы. Ещё вам самим нужно:
> - создать репозиторий `tsis01-<StudentID>` из шаблона курса;
> - зарегистрировать аккаунт InfinityFree и получить поддомен. SSL-сертификат может выдаваться не сразу, поэтому этим лучше заняться уже сейчас, параллельно с моей работой.

## Output used

- `docs/03_design.md` (architecture, structure, navigation, language switching, storage, hosting configuration, decisions D-01…D-05 with trade-offs, traceability table).
- `docs/diagrams/sitemap.mmd`, `sequence-language-switch.mmd`, `sequence-contact-form.mmd`, `component.mmd`, `wireframes.md`.
- Requirement changes: FR-12/AC-12 (language buttons stay visible on mobile), AC-15 (cookies set by the site's own code; hosting cookie disclosed).
- Committed in `T3: architecture, design decisions, UML diagrams and wireframes`.

## Problems found

- The assistant could not render the Mermaid diagrams: opening a local test page was refused by the permission system, so the syntax was checked only by reading.
- The assistant predicted that InfinityFree might set its own cookie, which would have made the original AC-15 ("no cookies at all") impossible to pass — this prediction was confirmed after deployment (exchange 04).

## Changes made

- I accepted the single-page design (D-01) and the "English in HTML, KK/RU in dictionary files" approach (D-02).
- AC-12 and AC-15 were changed in both `01_requirements.md` and `requirements.csv`, with an entry in the change log.

## Verification sources

- Submission Guide: "Website rules for automated checks" (sections may be on one page or several; language buttons on every main page; `<html lang>` must change).
- Slides, T3: sitemap, desktop and mobile wireframes, one use-case or sequence diagram and one component or class diagram in editable Mermaid/PlantUML source, at least two design decisions.
- Diagram rendering still to be confirmed on mermaid.live.
