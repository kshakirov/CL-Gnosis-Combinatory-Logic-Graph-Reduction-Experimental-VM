# CL-Gnosis

CL-Gnosis is a research repository for machine representations of combinatory logic, application graphs, and rewriting systems.

The repository currently has two active directions:

1. **Gnosis Arena/Wasm/UI** — graph-shaped state in C/Wasm projected directly into the browser DOM without a Virtual DOM.
2. **Markov Assembly** — a positional Markov normal algorithm experiment on x86-64 with SIMD pattern matching.

A separate native experiment materializes a minimal `APP(left, right)` node through a C and x86-64 assembly boundary.

## Current status

| Subsystem | Status | Verified behavior |
|---|---|---|
| `gnosis/storm-admin/` | Working experiment; partial URL router | Wasm arena, object pool, HTML templates, selected topology data; exact-path dispatch (not yet Back/Forward or synchronized direct URL root selection) |
| `markov/` | Active assembly project | Etude 1 proves positional SIMD rewriting; Etude 2 starts a variable-length rule descriptor controlled directly through the C/assembly ABI |
| `research/dom-bindings/` | Isolated working experiment | `nodeId → DOM` bindings, dirty-node list, targeted DOM patching |
| `research/native-app/` | Minimal working experiment | Materialization of one `APP` node in an arena |
| Combinatory graph reducer | Planned | `S/K/I` reduction, compiler, and runtime are not implemented yet |

`research/historical/cl-gnosis` is a historical Scheme stub. It prints a simulated pipeline and is not a working reducer.

## Quick start

### Storm Admin

Requires Clang with the `wasm32` target, Node.js, and Python 3.

```sh
cd gnosis/storm-admin
make check
make serve
```

Open `http://localhost:8000`.

The current static server does not provide SPA fallback for direct nested URLs.
`make check` is a Wasm smoke check, not a browser-routing test.

### Native APP experiment

```sh
cd research/native-app
make
./experiment
```

### Markov Assembly

Requires x86-64 Linux and GCC/GAS.

```sh
cd markov
make
./etude1
```

Current reference output:

```text
tape before is abc xyz
counter is 7
tape is zzc zzz
```

## Documentation

- [Project Wiki](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki)
- [Architecture](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki/Architecture)
- [Memory Contract](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki/Memory-Contract)
- [UI Workflow](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki/UI-Workflow)
- [Combinatory Model](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki/Combinatory-Model)
- [Markov Assembly](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki/Markov-Assembly)
- [Engineering Decisions](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/wiki/Engineering-Decisions)

Documentation follows the Sclerotix structure: **Architecture**, **Engineering Decisions**, **Research**.

- [English contents](context/wiki/Home-EN.md) · [Русское оглавление](context/wiki/Home-RU.md)
- [Current URL router](context/wiki/Routing.md) · [URL-роутер](context/wiki/Routing-RU.md)
- [Documentation policy](context/wiki/Documentation-Policy.md) · [Правила](context/wiki/Documentation-Policy-RU.md)
- [ADR sources](docs/adr/)

`context/wiki/` contains editable Wiki sources. Accepted decisions, partial implementations,
isolated experiments and research proposals are documented separately.
