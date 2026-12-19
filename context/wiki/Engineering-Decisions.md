[[English|Engineering-Decisions]] | [[Русский|Engineering-Decisions-RU]]

# Engineering Decisions

Accepted decisions, rationale and limitations. Decision status and implementation
status are separate. Numbering continues from `docs/adr/`; the 0004 gap is retained.

## Current agreements

- Graph links are node indices; Wasm memory bases are exported separately.
- C/Wasm owns application state; JS projects it into the DOM.
- Page switching and dirty patching are separate; the latter is demonstrated separately.
- Markov, native APP and browser experiments remain independent.
- Native payloads are allowed; Church numerals are not mandatory for UI experiments.
- Native browser component composition is being investigated in Storm Admin; the hypothesis is not a universal component contract.

## ADR index

| ADR | Subject | Status |
|---|---|---|
| 0001 | Combinatory graph model | Proposed; reducer not implemented |
| 0002 | Structural numbers | Research proposal |
| 0003 | Pointer reversal / spine crawl | Research proposal |
| 0005 | Scheme walking skeleton | Superseded; historical stub retained |
| [[0006|ADR-0006-URL-Routing]] | URL routing and application handlers | Accepted; partially implemented |

Original ADRs 0001–0005:
[docs/adr](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/tree/dev/docs/adr).
Expected benefits in proposals are not verified properties of the implementation.

## Maintenance

Record context, decision, boundaries, implementation status and verification.
A replacement decision receives a new ADR referencing the previous one.
See [[Documentation Policy|Documentation-Policy]].

Research decisions without an accepted system-wide contract belong in Architecture and
their research task, without an ADR number.
