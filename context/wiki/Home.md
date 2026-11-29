# CL-Gnosis

CL-Gnosis исследует машинное представление комбинаторной логики, графов аппликаций и систем переписывания.

## Активные направления

### Gnosis Arena/Wasm/UI

**Статус: работающий эксперимент.**

`apps/storm-admin/` хранит состояние интерфейса в C/Wasm-арене. JavaScript читает линейную память, выбирает HTML-шаблон по активному корню и обновляет DOM. Отдельный эксперимент подтверждает dirty-обновления без полной перерисовки.

### Markov Assembly

**Статус: работающий эксперимент.**

`src/experiments/markov-gcc-asm/` реализует позиционный НАМ на x86-64: правила проверяются по приоритету на текущей позиции, образец сравнивается через SIMD, равнодлинная замена выполняется на месте.

### Комбинаторный редуктор

**Статус: план и исследовательская модель.**

Минимальная материализация узла `APP` работает, но редукция `S/K/I`, compiler и полноценный runtime ещё не реализованы. Исторический `bin/cl-gnosis` является заглушкой.

## Навигация

- [[Quick Start|Quick-Start]]
- [[Architecture]]
- [[Memory Contract|Memory-Contract]]
- [[UI Workflow|UI-Workflow]]
- [[Combinatory Model|Combinatory-Model]]
- [[Markov Assembly|Markov-Assembly]]
- [[Engineering Decisions|Engineering-Decisions]]
- [[Первое приближение|first approximation]]
