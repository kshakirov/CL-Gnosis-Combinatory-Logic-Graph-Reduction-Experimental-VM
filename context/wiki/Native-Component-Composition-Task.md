[[English|Native-Component-Composition-Task]] | [[Русский|Native-Component-Composition-Task-RU]]

# Engineering Task: Storm Admin App Shell

GitHub Issue: [#6 — Native Component Composition / App Shell](https://github.com/kshakirov/CL-Gnosis-Combinatory-Logic-Graph-Reduction-Experimental-VM/issues/6).

## Goal

Run the first native component composition experiment in Storm Admin.

## Steps

1. Create the shared App Shell HTML template.
2. Create a separate Header component with a navigation menu.
3. Create a separate Footer component.
4. Provide named slots for Header, Page and Footer.
5. Test composition with Shadow DOM and native `slot`.
6. Integrate existing pages with App Shell.
7. On navigation replace only Page Slot contents.

## Acceptance criteria

- Header and Footer are instantiated once.
- Existing routes continue to work.
- Page transitions do not recreate Header and Footer.
- Navigation menu events work.
- Composition uses browser-native mechanisms.
- No universal component engine is introduced.
- The Arena contract is unchanged.

## Documentation

Record the observed workflow: template definition, component instantiation, placement,
event binding and slot-content replacement. Document Shadow DOM and slot limitations
based on the experiment.

## Out of scope

Topology tabs, new server operations, reactivity and a universal redraw mechanism.

Shadow DOM is a hypothesis to test, not a required mechanism for all future components.
