[[English|Architecture]] | [[Русский|Architecture-RU]]

# Architecture

Current structure at `dev:d7a280c`. Decisions live in [[Engineering-Decisions]];
plans live in [[Research]].

## Independent tracks

| Directory | Purpose | State |
|---|---|---|
| `gnosis/storm-admin/` | C/Wasm arena, native HTML templates, Vanilla JS | Working UI experiment; partial URL router |
| `markov/` | Positional rewriting in C/x86-64 assembly | Independent etudes |
| `research/native-app/` | APP creation across the C/assembly boundary | Minimal experiment, not a reducer |
| `research/dom-bindings/` | Dirty IDs and targeted DOM updates | Isolated experiment |
| `research/memory/`, `research/pages/` | Earlier experiments | Preserved separately |
| `research/historical/cl-gnosis` | Scheme pipeline stub | Historical material |

These tracks do not share an implemented runtime.

## Storm Admin

C/Wasm owns nodes, strings and the active root. JS reads memory through exported
bases, invokes Wasm commands and instantiates HTML templates. There is no Virtual DOM.

- `arena.c`: memory, fixtures and root selection.
- `wasm_lib.js`: initialization, node and string access.
- `routes.js`: application route table.
- `router.js`: URL dispatch.
- `topologies_page.js`, `topology_page.js`: page handlers and rendering.
- `app.js`: startup.

Startup is `initWasm() → routeCurrentUrl() → handler → render`.
Clicks still select the arena root before calling `navigate()`; this is a temporary
deviation from the agreed contract. See [[Routing]].

### Browser Native First

The browser is treated as a computing platform, not only as a display mechanism.

When the browser provides a suitable native mechanism, Gnosis uses it instead of
reimplementing the capability or adding another abstraction layer.

Gnosis connects browser-native mechanisms to the application model and Arena without
duplicating platform functionality. Custom mechanisms are introduced only when browser
capabilities are insufficient.

`URLPattern` is a possible application of this principle for URL matching; it is not
currently implemented in Storm Admin.

Dirty patching is demonstrated in a separate experiment, not integrated into Storm Admin.
Binding helpers in `wasm_lib.js` reference `nodeToDomMap`, which is not in that module's
scope. Their presence is not evidence of working integration.

## Contracts

- [[Memory Contract|Memory-Contract]] — Russian.
- [[UI Workflow|UI-Workflow]] — Russian.
- [[Markov Assembly|Markov-Assembly]] — Russian.

S/K/I reduction, pointer reversal and a shared compiler remain research directions.
