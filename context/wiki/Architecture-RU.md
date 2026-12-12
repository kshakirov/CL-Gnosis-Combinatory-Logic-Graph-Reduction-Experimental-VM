[[English|Architecture]] | [[Русский|Architecture-RU]]

# Architecture

Текущее устройство на `dev:d7a280c`. Решения — в
[[Engineering Decisions|Engineering-Decisions-RU]], планы — в [[Research|Research-RU]].

## Независимые линии

| Каталог | Назначение | Состояние |
|---|---|---|
| `gnosis/storm-admin/` | C/Wasm-арена, HTML-шаблоны, Vanilla JS | Работающий UI-эксперимент; URL-роутер частичен |
| `markov/` | Позиционное переписывание, C/x86-64 Assembly | Самостоятельные этюды |
| `research/native-app/` | Создание APP через границу C/Assembly | Минимальный эксперимент, не редуктор |
| `research/dom-bindings/` | Dirty-ID и точечное обновление DOM | Изолированный эксперимент |
| `research/memory/`, `research/pages/` | Предыдущие этюды | Сохраняются отдельно |
| `research/historical/cl-gnosis` | Scheme-заглушка предполагаемого конвейера | Исторический материал |

Общего runtime у этих линий пока нет.

## Storm Admin

C/Wasm хранит узлы, строки и активный корень. JS читает память через экспортированные
базы, вызывает команды Wasm и материализует HTML-шаблоны. Virtual DOM не используется.

- `arena.c` — память, фикстуры и выбор корня.
- `wasm_lib.js` — инициализация, чтение узлов и строк.
- `routes.js` — таблица маршрутов приложения.
- `router.js` — чтение URL и вызов обработчика.
- `topologies_page.js`, `topology_page.js` — обработчики и рендер страниц.
- `app.js` — начальная загрузка.

Начальный путь: `initWasm() → routeCurrentUrl() → handler → render`.
При клике выбор корня пока выполняется до `navigate()`.
Это временное расхождение с целевым контрактом, а не второй штатный способ навигации.
Подробности и ограничения — [[URL-роутер|Routing-RU]].

Dirty-патчинг подтверждён отдельным этюдом, но не завершён в Storm Admin.
В `wasm_lib.js` функции привязок обращаются к `nodeToDomMap`, которого нет
в области видимости этого модуля; наличие функций не означает рабочую интеграцию.

## Контракты

- [[Память|Memory-Contract]]
- [[UI Workflow|UI-Workflow]]
- [[Markov Assembly|Markov-Assembly]]

Редукция S/K/I, pointer reversal и общий компилятор остаются исследованиями.
