# CL-Gnosis

CL-Gnosis is a research repository for machine representations of combinatory logic, application graphs, and rewriting systems.

The repository currently has two active directions:

1. **Gnosis Arena/Wasm/UI** — graph-shaped state in C/Wasm projected directly into the browser DOM without a Virtual DOM.
2. **Markov Assembly** — a positional Markov normal algorithm experiment on x86-64 with SIMD pattern matching.

A separate native experiment materializes a minimal `APP(left, right)` node through a C and x86-64 assembly boundary.

## Current status

| Subsystem | Status | Verified behavior |
|---|---|---|
| `apps/storm-admin/` | Working experiment | Wasm arena, object pool, active-root navigation, HTML template switching, selected topology data |
| `src/experiments/dom-bindings/` | Isolated working experiment | `nodeId → DOM` bindings, dirty-node list, targeted DOM patching |
| `src/experiments/markov-gcc-asm/` | Working experiment | Position-priority rule search, SIMD matching, equal-length replacement, rule restart after a match |
| `src/main.c`, `src/asm/app.S` | Minimal working experiment | Materialization of one `APP` node in an arena |
| Combinatory graph reducer | Planned | `S/K/I` reduction, compiler, and runtime are not implemented yet |

`bin/cl-gnosis` is a historical Scheme stub. It prints a simulated pipeline and is not a working reducer.

## Quick start

### Storm Admin

Requires Clang with the `wasm32` target, Node.js, and Python 3.

```sh
cd apps/storm-admin
make check
make serve
```

Open `http://localhost:8000`.

### Native APP experiment

```sh
cd src
make
./experiment
```

### Markov Assembly

Requires x86-64 Linux and GCC/GAS.

```sh
cd src/experiments/markov-gcc-asm
make
./markov
```

Current reference output:

```text
tape before is abc xyz
counter is 7
tape is zzc zzz
```

## Documentation

- [Project Wiki](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki)
- [Architecture](context/wiki/Architecture.md)
- [Memory Contract](context/wiki/Memory-Contract.md)
- [UI Workflow](context/wiki/UI-Workflow.md)
- [Combinatory Model](context/wiki/Combinatory-Model.md)
- [Markov Assembly](context/wiki/Markov-Assembly.md)
- [Engineering Decisions](context/wiki/Engineering-Decisions.md)

Every documented capability is labeled as **working**, **experimental**, or **planned**.
