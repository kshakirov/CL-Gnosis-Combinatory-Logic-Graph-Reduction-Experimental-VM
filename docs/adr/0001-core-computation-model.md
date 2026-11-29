# 1. Core Computation Model: Combinatory Graph Reduction

## Status
Proposed target model — not implemented

## Context
Traditional virtual machines (including typical Lisp or Scheme implementations) rely on von Neumann architecture paradigms: linear byte-code arrays, explicit hardware registers, and a sequential execution stack. 

However, standard formalisms based on bound variables and explicit syntax trees suffer from complex substitution overhead (the variable capture problem), making dynamic logic tracking and mathematical formalization heavy and error-prone. We need a fundamental computation model that unifies code and data into a single, fluid spatial geometry while eliminating naming contexts entirely.

## Decision
The research target is a **Combinatory Graph Reduction Machine** based on Haskell Curry’s combinatory logic. This ADR describes a target model, not the current runtime. The implemented code currently materializes APP nodes and uses application graphs as experimental state; it does not reduce an $S,K,I$ graph.

1. **Homogeneous Memory Structure**: Candidate runtime nodes are atoms and application nodes `@(left, right)`.
2. **Variable Elimination**: A future compiler may perform meta-abstraction before execution.
3. **Execution as Topology**: A future reducer is expected to rewrite connections in the application graph until a selected normal form is reached.

## Consequences
* **Positive**: 
  * Total elimination of the variable capture problem and environment lookup overhead during runtime.
  * Operational Monism: Syntax, execution, and proofs become identical representation structures.
  * Natural support for lazy evaluation and sharing (avoiding redundant evaluation of shared graph structures).
* **Negative**:
  * Traditional linear debugging tools and standard call-stack trace analyses become obsolete and unusable.
  * High pressure on memory management and pointers, since computation constantly reshapes the graph in the heap.
