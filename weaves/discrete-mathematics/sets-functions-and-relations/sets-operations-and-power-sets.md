---
id: 19cbc3d0-36ec-5595-88fa-57b912b82d5c
slug: sets-operations-and-power-sets
title: Sets, operations, and power sets
summary: Think of a **set** as an unordered collection of distinct items, like a club's member roll where
  sorting names differently or listing the same name twice does not change who belongs.
extractiveSummary: Think of a **set** as an unordered collection of distinct items, like a club's member
  roll where sorting names differently or listing the same name twice does not change who belongs.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - sets-functions-and-relations
tags:
- discrete-mathematics
- distilled-summary
- mathematics
- quarry-school
- sets-functions-and-relations
relationships:
  prerequisites: &id001
  - discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality
  - discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes
  - discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations
  - discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Sets, operations, and power sets

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Sets, functions, and relations on [Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a **set** as an unordered collection of distinct items, like a club's member roll where sorting names differently or listing the same name twice does not change who belongs. You can write a set in **roster notation** by listing its members inside braces, like {2, 4, 6}, or in **set-builder notation** by stating a membership rule, like {x ∈ ℤ : x is even and 1 ≤ x ≤ 6}, writing x ∈ A when x belongs to A, and writing |A| for the number of elements in a finite set A (so |{2, 4, 6}| = 3). Sets combine by pooling all members (**union**, A ∪ B), keeping shared members (**intersection**, A ∩ B), removing one set from another (**difference**, A ∖ B), or taking everything outside a set inside a universe (**complement**, A'). Two higher constructions collect every subset of A into the **power set** P(A) and every ordered pair from A and B into the **Cartesian product** A × B.

## Core Rule

Set A is a subset of B (written A ⊆ B) iff ∀x (x ∈ A → x ∈ B); A = B iff A ⊆ B and B ⊆ A. For finite sets, |P(A)| = 2^{|A|} and |A × B| = |A| · |B|.

## Key Steps

1. Distinguish element membership (x ∈ A) from subset inclusion (every element of S is in A), especially inside power sets.
2. Unpack compound set expressions by applying the table's membership tests layer by layer to an arbitrary element x (for example, x ∈ A ∩ (B ∖ C) unpacks first to x ∈ A ∧ x ∈ B ∖ C, then to x ∈ A ∧ x ∈ B ∧ x ∉ C).
3. Prove set equality A = B by double inclusion: first assume x ∈ A and deduce x ∈ B, then assume x ∈ B and deduce x ∈ A.
4. List every subset of a finite set systematically by size (0 elements, 1 element, ..., n elements) to verify P(A) has 2^{n} members.
5. Form A × B by pairing each element of A with every element of B in ordered pairs (a, b), remembering that A × B ≠ B × A whenever A and B are both nonempty and A ≠ B (if either set is ∅, both products equal ∅).

## Watch Out

Confusing ∈ (is an element of) with being a subset, or thinking P(∅) = ∅ instead of {∅}. Because ∅ is a subset of every set, |P(∅)| = 2⁰ = 1.

## Diagrams

![Power set size |P(A)| = 2^n](./assets/diagrams/sets-operations-and-power-sets-picture-1.svg)

## Connections

- **Interactive lesson:** [Sets, operations, and power sets on Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md)
- **Next in unit:** [Functions, bijections, and infinity](./functions-bijections-and-cardinality.md)
- **Builds on:** [Propositional logic and truth tables](../../discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md) — Mirroring logical OR, AND, and NOT laws directly in set union, intersection, and complement proofs
- **Comes back in:** [Functions, bijections, and infinity](../../discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality.md) — Comparing cardinalities of sets and their power sets via Cantor's theorem
- **Comes back in:** [Relations and equivalence classes](../../discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes.md) — Defining binary relations on A as subsets of the Cartesian product A × A
- **Comes back in:** [Counting, permutations, combinations](../../discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations.md) — Relating binomial coefficient sums to the total number of subsets in a power set
- **Comes back in:** [Finite automata and regular languages](../../discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages.md) — Constructing DFA states from the power set P(Q) of NFA states in subset construction
