[[English|Routing]] | [[Русский|Routing-RU]]

# URL Routing

Code baseline: `dev:d7a280c`. Agreed contract: [[ADR-0006|ADR-0006-URL-Routing]].

## Implemented path

1. `app.js` awaits `initWasm()`, then calls `routeCurrentUrl()`.
2. The dispatcher reads `location.pathname` and scans `routesTable`.
3. An exact match calls `handler(params)`.
4. `navigate(url)` calls `pushState` and then dispatches.
5. The handler clones a template and replaces `#workspace`.

| Path | Handler | Parameter |
|---|---|---|
| `/` | `showTopologies` | `undefined` |
| `/topologies/10` | `showTopology` | `10` |
| `/topologies/11` | `showTopology` | `11` |
| `/topologies/12` | `showTopology` | `12` |

These are literal paths, not dynamic `/topologies/:id` matching.
10–12 are arena subgraph roots, not topology IDs 0–2.
`showTopology(id)` reads `readNode(id)` and its right child's data.

## Current gaps

- List clicks select the root before navigation; direct URLs do not select it.
- `showTopologies()` does not restore the list root.
- There is no `popstate` listener.
- Unknown paths silently leave the current view unchanged.
- Links have a hardcoded localhost href instead of their destination path.
- Direct nested HTTP requests have no SPA fallback.
- Relative script URLs and `./arena.wasm` need adjustment/testing for direct nested loads.

`make check` only checks Wasm instantiation and initial dirty count, not routing.

## Accepted next step

Keep a simple route array. The router knows paths, handlers and parameters, not
the arena or DOM. A handler selects the root through Wasm and renders the result.
Startup, programmatic navigation and Back/Forward share one dispatcher.
Dynamic matching and public IDs are subsequent steps; no lookup optimization is required.

The original [[decision and ticket|STORM_ADMIN_URL_ROUTER_DECISION_AND_TICKET]]
is in Russian and describes target behavior, not completed implementation.
