[[English|ADR-0006-URL-Routing]] | [[Русский|ADR-0006-URL-Routing-RU]]

# ADR-0006. Storm Admin URL Routing

**Decision:** accepted.
**Date:** 2026-12-12.
**Implementation:** partial at `dev:d7a280c`.

## Context

Application navigation, startup and Back/Forward must select the same state.
Selecting a page before changing the URL creates a second control path.

## Decision

- `routesTable` is application data: paths and handlers.
- `routeCurrentUrl()` reads the current path, matches a route, extracts parameters
  when dynamic matching is supported, and calls its handler.
- The router knows neither the arena nor templates.
- The handler validates application parameters, selects the Wasm root and renders.
- `navigate(url)` updates history and immediately dispatches.
- `popstate` invokes the same dispatcher without adding history.
- Once Wasm is initialized, dispatch once using the current URL.

An array of exact paths suffices for this etude. Future public paths are
`/topologies` and `/topologies/:id`; topology IDs are not arena indices.
Current `/` and `/topologies/10–12` are an interim experiment contract.

## Limitations

Root selection in handlers, popstate, not-found handling and dynamic parameters
are not implemented yet. Direct nested loading needs SPA fallback and correct
asset URLs. Dirty patching is outside this stage.

## Completion checks

1. Direct URL, clicks and Back/Forward select the same page and arena root.
2. `navigate()` dispatches exactly once.
3. Unknown routes and missing topologies produce an explicit result.
4. Direct loading/refresh of nested URLs loads JS and Wasm successfully.
5. Returning to the list restores its root.
6. Links carry real destination URLs; modified clicks retain browser behavior.

These are acceptance criteria, not a test completion report.

## Consequences

One dispatch path, with no Wasm dependencies inside the router.
Page code may initially combine handler and renderer.
Search optimization, dirty patching and combinatory reduction are not prerequisites.

## Related material

[[Current implementation|Routing]] ·
[[Original decision and ticket|STORM_ADMIN_URL_ROUTER_DECISION_AND_TICKET]]
