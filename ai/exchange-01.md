---
id: 1
date: 2026-12-05
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: planning
---
## Prompt summary

Before any code was generated, I asked the assistant to start with the requirements baseline (T1). Earlier in the same session it had read the two assignment PDFs (slides and Submission Guide), so it had the full assignment as context. It asked me three scope questions first; my answers are included below.

## Exact prompt

```
Сначала требования
```

The assistant then asked three questions (authentication, contact method, page structure). My exact answers:

```
Нужна ли на сайте авторизация?  -> "без авторизаций, и почему ты мне сейчас предлагаешь PHP?"
Как посетитель будет с вами связываться? -> "Форма → mailto + ссылки (Recommended)"
Какая структура сайта? -> "здесь нужно что бы ты помог потому что преподователь предложил собственную структуру проекта"
```

## Complete response

Text of the assistant's reply after my answers (the files themselves are in the repository; tool actions are listed under "Output used"):

> Отвечу на оба вопроса.
>
> **Почему я предложил PHP.** Только из-за авторизации. Чтобы закрытый раздел был по-настоящему закрыт, пароль нужно проверять на сервере, а из серверных языков InfinityFree поддерживает только PHP. Без авторизации PHP не нужен: сайт будет чисто статическим (HTML, CSS, JS).
>
> **Про структуру преподавателя.** Шаблон из гайда описывает структуру *репозитория*: `src/`, `docs/`, `ai/`, `submission/`. Сам сайт лежит в `src/`, и как он устроен внутри, решаете вы. Скрипт проверки принимает разделы `data-section` как на одной странице, так и на нескольких. Я предлагаю одну страницу `src/index.html` со всеми восемью разделами и якорным меню. Тогда переключатель языка автоматически есть на «каждой главной странице», и тестировать проще. Окончательно это решим в T3 (дизайн), а требования я сформулирую так, чтобы они подходили к обоим вариантам.
>
> Пишу требования в `docs/` по шаблону репозитория.

Final message of the exchange:

> Требования (T1) готовы: создал два файла. Скрипт проверил CSV на соответствие гайду, ошибок нет.
>
> - docs/01_requirements.md — основной документ:
>   - аудитория и цели посетителей, границы проекта (что входит и что нет), ограничения, допущения;
>   - функциональные требования FR-01…FR-13, по одному на каждый из восьми разделов `data-section`, плюс переключатель языка, меню, форма и обработка ошибок;
>   - нефункциональные NFR-01…NFR-09: адаптивность, удобство, доступность, приватность, безопасность, производительность, поддерживаемость, совместимость, кодировка;
>   - user stories US-01…US-10 с критериями приёмки AC-01…AC-17 в формате Given/When/Then;
>   - бэклог B-01…B-14 по приоритетам (Must / Should / Could), две итерации, риски RISK-01…RISK-09 и журнал изменений.
> - docs/requirements.csv — те же требования в формате гайда: 13 FR, 9 NFR, 10 US, 17 AC, итерации 1 и 2. Заголовок совпадает с образцом, кодировка UTF-8 без BOM, все ссылки на родителя ведут на существующие ID, у каждой истории есть критерии.
>
> **Ваши решения, которые учтены:**
> - авторизации нет (`has_auth: false`), PHP и база данных исключены;
> - форма проверяет поля и открывает почтовый клиент посетителя, на сервер ничего не уходит;
> - требования не привязаны к числу страниц, одностраничный вариант окончательно выберем в T3.
>
> **Что важно знать:**
> - Документы на английском, как образцы в гайде. Если нужен русский, переведу.
> - Журнал изменений и итерации содержат только реальные события. Записи о чекпоинтах с преподавателем добавим, когда они пройдут.
> - Этот разговор можно использовать как AI-обмен №1 (этап planning) для `ai/exchange-01.md`. Инструмент — Claude Code (десктоп), модель — Claude Opus 5.5. Точный промпт и полный ответ лучше скопировать из этого окна, а не пересказывать.
> - Для T2 понадобятся ваши настоящие данные: имя (как показывать на сайте), специальность в КБТУ, школа, предметы, хобби и достижения, проекты, планы, ссылки для контактов. По ним составим инвентаризацию контента и для каждого пункта решим: публикуем, держим в тайне или убираем.

## Output used

- `docs/01_requirements.md` v0.1 and `docs/requirements.csv` (13 FR, 9 NFR, 10 US, 17 AC, two iterations), committed in `T1: requirements baseline, user stories and backlog`.
- The assistant validated the CSV with a Python script (header, ID patterns, parent references, every US has an AC, UTF-8 without BOM).

## Problems found

- The first suggestion mentioned PHP although I did not want authentication — it was only needed for the auth option; after my question the assistant removed PHP and databases from scope.
- The assistant did not know whether the teacher's "structure" meant the repository or the website; it clarified that the Submission Guide defines the repository layout and the site layout inside `src/` is my choice.
- AC-12 and AC-15 later turned out to need refinement (see exchange 02 and 04).

## Changes made

- No authentication (`has_auth: false`), contact via a validated form that opens `mailto:`, requirements written independent of the number of pages.
- Documents written in English to match the Submission Guide examples.

## Verification sources

- Assignment slides "Lesson 14 - Software Engineering - TSIS 01" (T1 requirements: ≥ 8 FR, ≥ 6 NFR, ≥ 6 US with Given/When/Then, stable IDs, ≥ 2 iterations).
- "TSIS #01 Submission Guide" (`requirements.csv` column names and ID patterns).
- Python CSV check output: `{'FR': 13, 'NFR': 9, 'US': 10, 'AC': 17} iterations: ['1', '2'] … US without AC: [] … OK`.
