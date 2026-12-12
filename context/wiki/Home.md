# CL-Gnosis

CL-Gnosis исследует машинное представление комбинаторной логики, графов аппликаций и систем переписывания.

## Активные направления

### Gnosis Arena/Wasm/UI

**Статус: работающий эксперимент.**

`gnosis/storm-admin/` хранит состояние интерфейса в C/Wasm-арене. JavaScript читает линейную память, выбирает HTML-шаблон по активному корню и обновляет DOM. Отдельный эксперимент подтверждает dirty-обновления без полной перерисовки.

### Markov Assembly

**Статус: работающий эксперимент.**

`markov/` — самостоятельный проект НАМ на x86-64. Первый этюд проверил позиционный SIMD-поиск и равнодлинную замену; второй строит формат правил переменной длины от явного C/assembly-контракта.

### Комбинаторный редуктор

**Статус: план и исследовательская модель.**

Минимальная материализация узла `APP` работает, но редукция `S/K/I`, compiler и полноценный runtime ещё не реализованы. Исторический `research/historical/cl-gnosis` является заглушкой.

## Навигация

- [[Quick Start|Quick-Start]]
- [[Architecture]]
- [[Memory Contract|Memory-Contract]]
- [[UI Workflow|UI-Workflow]]
- [[Storm Admin: URL-роутер|STORM_ADMIN_URL_ROUTER_DECISION_AND_TICKET]]
- [[Combinatory Model|Combinatory-Model]]
- [[Markov Assembly|Markov-Assembly]]
- [[Engineering Decisions|Engineering-Decisions]]
- [[Первое приближение|first approximation]]
