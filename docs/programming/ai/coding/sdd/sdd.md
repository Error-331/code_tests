# Spec-Driven Development (SDD)

An engineering method where detailed, structured text rules and requirements serve as the primary _source of truth_. Instead of writing loose prompts and letting an 
AI code blindly (_vibe coding_), user writes an explicit technical specification first, and AI agents generate code and tests to match.

Within the framework of the provided decision-making criteria (_Definition of Done_, hereinafter referred to as _DoD_) and the mechanism for working with uncertainty 
through the GAP register, competent authorities provide confirmed knowledge, assumptions and open questions.

Elements that can be incorporated into a project in docs-as-code mode without changing the development technology stack:

- an artifact model and basic _traceability_ invariants between them;
- DoD as a minimum quality threshold for key artifacts;
- a gap registry as a "legal incompleteness" for R&D;
- recording architecturally significant decisions in ADR format;
- a human-in-the-loop "human ↔ AI agent" interaction protocol, defining the boundaries of responsibility and the conditions for mandatory human intervention;

The proposed approach is focused on software projects in which **technical documentation** is considered a managed engineering **artifact** and, as a result, must be suitable 
for work in _docs-as-code_ mode, stored in a versioned form, reviewed in a similar way to changes in the code, and preserve the history of the evolution of solutions.

An essential requirement is _traceability_ – the presence of explicit links between requirements, scenarios, models/diagrams, architectural decisions and checks, allowing 
the reasons for decisions taken to be reconstructed and the consistency of the documentation outline to be monitored.



1. Теоретические основания и контекст

подход docs-as-code рассматривается как организационно-технологическая модель производства и сопровождения технической документации, при которой используются те же инструменты и инженерные практики, что и при разработке программного кода, системы контроля версий, изменения через pull request с ревью, ведение задач в issue-трекере, автоматизированные проверки и воспроизводимые сборки, а также хранение материалов в лёгких текстовых форматах (Markdown/AsciiDoc и др.).

На уровне инженерии требований широко применяется трассируемость и инструменты её поддержки, включая практику ведения матрицы трассируемости требований (Requirements Traceability Matrix, RTM) и её вариации, связывающие требования с источниками, реализацией и проверками.

Формат ADR описывает контекст, принятое решение и последствия, тем самым сохраняя причинность выбора и снижая риск “повторного изобретения” решений при смене участников или пересмотре архитектуры.
Тем не менее ADR сам по себе не задаёт полного жизненного цикла документации и не решает задачу согласования доменных определений, требований, сценариев, данных и проверок в едином контуре.
Он закрывает “память решений”, но не заменяет структуру артефактов и правила их эволюции.

Diátaxis и шаблоны улучшают структуру и читабельность; трассируемость усиливает контроль связей требований и проверок; ADR сохраняет причинность архитектурных выборов; AI ускоряет подготовку материалов.

SDD отвечает на вопрос о том, какие классы артефактов необходимо последовательно сформировать, как связать их трассировкой и как управлять их эволюцией (например, домен → требования → сценарии → данные → архитектура → тест-следы), тогда как docs-as-code отвечает на вопрос, какими инструментами и инженерными практиками обеспечить воспроизводимость, сопровождаемость и проверяемость этих артефактов.

2. Концепция SDD (Spec-Driven Documentation)

SDD отвечает на вопрос “что именно должно быть зафиксировано и как это связано”, какие классы артефактов считаются обязательными, каковы их роли, какие связи трассируемости должны присутствовать, и по каким правилам изменения в одном артефакте порождают пересмотр зависимых элементов.

Под “spec” в SDD понимается не только формальное требование, но любой документированный артефакт, выступающий источником правды для определённого аспекта системы. К таким артефактам относятся терминологический словарь и границы предметной области, требования и ограничения, сценарии поведения, модели данных и контракты, архитектурные представления и интерфейсы, а также записи архитектурно значимых решений (ADR) и подтверждающие проверки. Смысл подхода не в расширении числа документов, а в том, чтобы каждому типу знания было отведено “своё место”, а связи между слоями были явными, проверяемыми и пригодными для ревью.

SDD опирается на принцип этапности, артефакты формируются последовательно по мере снижения неопределённости, а каждый следующий слой опирается на уже закреплённые основания. В типовом случае движение начинается с доменной части (границы, глоссарий, ключевые определения), затем фиксируются требования и ограничения, после чего требования переводятся в наблюдаемое поведение через сценарии и процессы. По мере стабилизации поведения уточняются данные и контракты, затем формируется архитектурное разбиение и интерфейсы компонентов, архитектурно значимые выборы фиксируются как ADR, а контур замыкается проверками и тест-следами.

Следующий принцип – единый источник правды. В SDD предполагается, что каждому термину, ограничению и утверждению соответствует предпочтительное место фиксации.

Принцип проверяемости проявляется в том, что артефакты имеют критерии готовности (DoD), а неопределённость не маскируется под уверенный текст. Если данных недостаточно или источники расходятся, это фиксируется как пробел – GAP – с указанием того, что именно неизвестно, почему это важно, какие варианты возможны и кто должен подтвердить выбор.

Во всех случаях недостатка информации агент фиксирует GAP, а не “догадывается” и не скрывает неопределённость.

3. Модель артефактов и трассируемость

В SDD техническая документация рассматривается не как один документ, а как связанный набор артефактов, каждый из которых фиксирует определённый слой знания о проекте и имеет своё место в общей структуре.
в SDD вводится модель артефактов как способ удерживать документацию в виде управляемого контура и связывать уточнения без логических разрывов.

В рамках модели выделяются классы артефактов, соответствующие типам знаний, которые проект фиксирует и уточняет. Доменная часть (D) удерживает язык описания и границы предметной области: глоссарий, определения, ключевые сущности и ограничения на смысл терминов. Требования (R) фиксируют то, что должно быть достигнуто, включая ограничения и критерии приёмки. Сценарии (S) переводят требования в наблюдаемое поведение и процессы, показывая, как требования проявляются в действиях и исключениях. Модели и диаграммы (M) дают компактные представления потоков и структур там, где текст перестаёт удерживать сложность (например, взаимодействия, последовательности, состояния). Артефакты данных (Data) уточняют сущности, словари, схемы и контракты обмена. Архитектурные материалы (A) описывают разбиение на компоненты и взаимодействия, а архитектурно значимые решения фиксируются как записи решений (Architectural Decision Records, ADR; далее – ADR), позволяя сохранять причинность выбора и альтернативы. Верификация (T) закрепляет способы подтверждения требований и критичных свойств качества. Смысл этой декомпозиции заключается не в “классификации ради классификации”, а в управляемости, когда каждому типу знания соответствует предпочтительное место фиксации, проще поддерживать целостность при изменениях и яснее видно, где именно должна быть внесена правка.

Для работы с неопределённостью вводится GAP-реестр как механизм “легальной неполноты”.

В записи GAP целесообразно удерживать критичность вопроса, допустимые варианты, ответственного за подтверждение и ожидаемый этап закрытия.

4. Жизненный цикл документации и критерии готовности

Жизненный цикл документации в SDD строится как управляемая последовательность уточнений, в которой каждый следующий слой опирается на уже закреплённые основания и уточняет их без логических скачков.

В общем:

В типовом случае движение начинается с предметной области: фиксируются границы системы, глоссарий и язык описания, на котором команда будет мыслить и согласовывать решения. Далее формируются требования и ограничения – то, что должно быть достигнуто и при каких условиях допустима реализация. Следующим шагом требования переводятся в наблюдаемое поведение через сценарии и процессы, на этом уровне проявляются варианты и исключения, а также становится видна потребность в моделях и диаграммах, удерживающих сложные потоки и взаимодействия в компактной форме. По мере стабилизации поведения уточняются данные и контракты обмена, затем формируется архитектурное разбиение, интерфейсы компонентов и контуры интеграций. Архитектурно значимые выборы фиксируются как решения (ADR), после чего документационный контур “замыкается” верификацией, проверками, тест-следами и процедурами подтверждения требований и критичных свойств качества. Данная последовательность не претендует на единственно возможную, однако отражает общий принцип, переход к следующему слою выполняется тогда, когда основания предыдущего слоя достаточно прояснены и зафиксированы так, чтобы на них можно было опираться.

В качестве примера текстовой нотации, пригодной для хранения в системе контроля версий и последующего ревью, может использоваться PlantUML

5.6. Инструментальный слой репозитория (.tools) и реестр утилит
Для поддержки воспроизводимости и контроля качества репозиторная среда дополняется инструментальным слоем .tools/, включающим утилиты, обслуживающие инженерный цикл документации. Их назначение – выполнять повторяемые операции сопровождения артефактов (поиск и извлечение сведений из репозитория, построение реестров и сводок, проверка ссылочной целостности, воспроизводимая генерация производных материалов, включая рендеринг диаграмм из текстовых исходников) и тем самым снижать долю ручной механической работы.

Отдельная роль .tools/ проявляется в контексте AI-ассистирования. Часть операций целесообразно выносить из контекста LLM в нативное исполнение, вместо передачи в модель больших фрагментов репозитория выполняется целевая операция (например, сборка диаграмм или построение сводки по артефактам), после чего агент получает компактный, проверяемый результат.

----------

Diátaxis: структура технической документации

Описательные:

Концепции (concepts, explanations) — описывают какое-то понятие, концепцию или объект, составляющий систему. Например: для чего нужен продукт, какие модули его составляют, как работает отдельный модуль, какие интерфейсы доступны и т. д.

Справочники (references) — полный список однородных компонентов продукта. Это могут быть: ключи командной строки, элементы синтаксиса, настройки, параметры, запросы к API, коды ошибок и т. п.

Директивные:

Туториалы (tutorials) — обучающие задачи с пошаговым решением. Проходя туториал, пользователь на конкретных примерах разбирается, как работает система. Туториалы нацелены на то, чтобы научить пользователя работать с продуктом. Решение поставленной задачи является не самоцелью туториала, а средством обучения пользователя.

Гайды (howto guides) — пошаговые инструкции по работе с продуктом. Гайды призваны помочь пользователю решить задачу, с которой он столкнулся в ходе работы. В отличие от туториалов гайды дают универсальные решения, не привязанные к конкретным примерам.

Справочники
Справочники перечисляют и описывают функциональные составляющие продукта — ключи командной строки, элементы синтаксиса, настройки, параметры, запросы к API, коды ошибок и т. п. К жанру справочников относятся справочники API, выгрузки Javadoc, перечни параметров у CLI-утилит, диаграммы классов в программной системе.


Гайды
Гайд по шагам описывает работу с какой-либо функцией продукта. Пользователь обращается к гайду, когда он уже работает с продуктом и ему нужно понять, как решить возникшую задачу: построить график, отправить API-запрос, изменить настройки и т. п.

- Поместите в название решаемую задачу.
- Начните с разумной отправной точки.
- Описывайте решение одной проблемы.

А вот чего делать не стоит:

Не привязывайте гайд к какому-то определенному набору данных.
Не делайте лишних отступлений.

Туториалы
Туториалы — это обучающие задачи с явно заданными входными данными и пошаговым решением. При этом решение задачи не является самоцелью туториала. Настоящая цель — сформировать у пользователя навыки работы с продуктом. Пользователь открывает туториал, чтобы научиться использовать продукт.

Чтобы написать хороший туториал:

Чётко сформулируйте задачу, которая будет решена при прохождении туториала.
Явно задайте начальные условия.

Приведите конкретные наборы данных, примеры кода и команд для выполнения задачи.

Придерживайтесь пошаговой структуры.


----------

Docs as Code / LaTeX и Dev container

----------

Поскольку этот сдвиг все еще созревает, появляются различные подходы: Kiro IDE, BMAD, GitHub Spec Kit и другие.

----------

PlantUML is an open-source tool that lets you create diagrams from simple, plain-text descriptions instead of using manual drawing tools.

Mermaid and Graphviz are the two best alternative tools for defining structures using text that AI understands perfectly.

Mermaid: This markdown-like syntax is native to GitHub, GitLab, and Notion. It is incredibly popular because it renders directly in your web browser without extra plugins.Graphviz (DOT): A classic graph visualization software that uses the DOT language. It is exceptionally powerful for complex, custom network topologies and large relational structures.D2: A newer, modern scripting language for diagrams that excels at automatic layout. It is highly readable and designed specifically for modern developer workflows.Structurizr DSL: A specialized text language based on the C4 model. It is perfect for telling an AI about high-level software architecture and system boundaries.

```plantuml
skinparam ranksep 20
skinparam dpi 125
skinparam packageTitleAlignment left

rectangle "Main" {
(main.view)
(singleton)
}
rectangle "Base" {
(base.component)
(component)
(model)
}
rectangle "<b>main.ts</b>" as main_ts

(component) ..> (base.component)
main_ts ==> (main.view)
(main.view) --> (component)
(main.view) ...> (singleton)
(singleton) ---> (model)
```

```mermaid
sequenceDiagram
    User->>App: Clicks Login
    App->>Server: Verifies Credentials
    Server-->>App: Returns Token
```


-----------

Spec Kit

Is an open-source toolkit created by GitHub for Spec-Driven Development (SDD) with AI coding assistants. It replaces random AI prompting with a structured, step-by-step workflow (specify → plan → tasks → implement) that turns ideas into working software.

Core

Constitution: Set up non-negotiable project rules, code standards, and goals.
Specify: Describe what to build and why, focusing on product scenarios rather than technical code.
Plan: Create a technical architecture blueprint from your specifications.
Tasks: Break the plan down into clear, sequenced, and manageable steps.
Implement: Let your AI agent execute the precise tasks safely.

Features

Works with your AI: Integrates with 30+ tools and coding agents like GitHub Copilot, Claude Code, and Cursor.
Reduces technical debt: Keeps a clear single source of truth (.specify Markdown files) that updates as your project changes.
Brings engineering discipline: Replaces unorganized trial-and-error prompting with repeatable, version-controlled artifacts.

BMAD Method (Build More Architect Dreams)

Is an AI-driven development framework module within the BMad Method Ecosystem that helps you build software through the whole process from ideation and planning all 
the way through agentic implementation. It provides specialized AI agents, guided workflows, and intelligent planning that adapts to your project’s complexity, whether 
you’re fixing a bug or building an enterprise platform.

Task master (Claude TaskMaster)

- Structured Workflows: Generates detailed task lists, acceptance criteria, and dependencies from a basic project brief or PRD (Product Requirements Document);
- MCP Integration: Connects directly to AI code editors so agents can read, update, and expand tasks on the fly;
- Multi-Model Support: Uses API keys from providers like Anthropic (Claude), OpenAI, Google Gemini, or Perplexity for research and task generation;
- Kanban Boards: Provides interactive VS Code and extension support to visually track and drag-and-drop task progress;

Prerequisites

NodeJS
API keys for accessing Anthropic or OpenAI models


