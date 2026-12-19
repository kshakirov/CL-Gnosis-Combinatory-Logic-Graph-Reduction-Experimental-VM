[[English|Native-Component-Composition]] | [[Русский|Native-Component-Composition-RU]]

# Native Component Composition

## Status

Research architecture and engineering decision. No universal component engine is being
designed; component semantics and page workflow are derived from Storm Admin experiments.

## Goal

Derive Gnosis component semantics and page-building workflow through the practical Go Storm
administration interface.

## Principles

- Browser Native First.
- Arena is the application-state space.
- DOM is the component-composition space.
- A component combines an HTML template and logic.
- Composition uses native browser mechanisms.
- No Virtual DOM, separate component tree or reconciliation mechanism is introduced.

## Research hypothesis

HTML Template, Shadow DOM, named slots, DOM API and Event API may suffice for composition.
Nesting is expressed by composing HTML representations. Shadow DOM remains a hypothesis
to test, not a mandatory choice.

## Experiment 1: App Shell

```text
App Shell
 ├── Header
 │    └── Navigation Menu
 ├── Page Slot
 │    └── Current Page
 └── Footer
```

Header and Footer persist for the application lifetime; navigation replaces Page Slot content.

## Experiment 2: Go Storm topology page

```text
Topology Page
 ├── Topology Header
 └── Tabs
      ├── Components
      │    ├── Generator
      │    ├── Worker × N
      │    └── Sink
      └── Runtime
```

Topology data comes from the server and is stored in Arena. A later experiment can examine
nested composition, reuse, tabs, events and targeted redraw. It is outside the App Shell task.

## Research workflow

Run the experiment, then record observed steps and behavior:

1. Define the HTML template.
2. Create a component instance.
3. Place the component in a slot.
4. Bind events.
5. Replace slot content during navigation.
6. Record Shadow DOM and slot limitations separately.

The component contract is determined by experiment results.

Current task: [[Storm Admin App Shell|Native-Component-Composition-Task]].
