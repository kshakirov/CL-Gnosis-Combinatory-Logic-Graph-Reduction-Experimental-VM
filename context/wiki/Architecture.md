# Architecture

## Статусы

- **Работает** — путь собирается и имеет проверяемый результат.
- **Эксперимент** — механизм подтверждён, но его контракт ещё может измениться.
- **План** — исследовательское или целевое решение без реализации.

## Текущая система

```text
CL-Gnosis
├── Gnosis Arena/Wasm/UI
│   ├── C/Wasm arena
│   ├── object pool
│   ├── active page root
│   ├── dirty node list
│   └── vanilla JS → HTML templates → DOM
├── native APP experiment
│   └── C arena → x86-64 curry_app()
└── Markov Assembly
    └── byte tape → prioritized rules → SIMD match → in-place replace
```

Эти линии не объединены общим runtime и не должны механически смешиваться.

## Gnosis Arena/Wasm/UI

**Статус: работающий эксперимент.**

Arena является авторитетным состоянием. JavaScript не записывает payload напрямую, а вызывает экспортированную команду Wasm и затем синхронизирует представление.

```text
DOM event
→ JS controller
→ Wasm command
→ Arena changes state
→ JS reads active root or dirty IDs
→ DOM update
```

Структурное изменение и локальная мутация разделены:

```text
active root changed → route and replace template
dirty atom changed  → patch bound DOM element
```

## Native APP

**Статус: минимальный работающий эксперимент.**

`research/native-app/main.c` создаёт арену из 16-байтовых узлов. `research/native-app/app.S` записывает tag, left index и right index нового APP-узла. Эксперимент подтверждает машинную границу C/assembly, но не выполняет редукцию.

## Markov Assembly

**Статус: работающий эксперимент.**

Марков является самостоятельной линией. Он использует собственный формат правил и не является частью Wasm-арены.

## Целевая модель

**Статус: план.**

Комбинаторная графовая редукция, pointer reversal, compiler и runtime остаются исследовательскими направлениями. Реализованные эксперименты не следует описывать как готовую VM.
