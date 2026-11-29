# Quick Start

## Storm Admin

**Статус: работающий эксперимент.**

Требуются Clang с target `wasm32`, Node.js и Python 3.

```sh
cd apps/storm-admin
make check
make serve
```

Открыть `http://localhost:8000`.

`make check` собирает `arena.wasm`, создаёт экземпляр модуля и проверяет исходное состояние dirty-списка.

## Native APP

**Статус: минимальный работающий эксперимент.**

```sh
cd src
make
./experiment
```

Программа создаёт два атома и вызывает ассемблерную функцию, материализующую `APP(0, 1)` в третьем узле арены. Это не редуктор.

## Markov Assembly

**Статус: работающий эксперимент.**

Требуются x86-64 Linux и GCC/GAS.

```sh
cd src/experiments/markov-gcc-asm
make
./markov
```

Ожидаемый результат:

```text
tape before is abc xyz
counter is 7
tape is zzc zzz
```

## Dirty DOM experiment

```sh
cd src/experiments/dom-bindings
make check
make serve
```

Эксперимент изолирован от Storm Admin и подтверждает локальный DOM patch через dirty-ID.
