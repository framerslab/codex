---
id: 43f20e4f-bf16-53a1-8ee0-81b6d35e406b
slug: relations-and-equivalence-classes
title: Relations and equivalence classes
summary: Sorting playing cards by suit or tracking who precedes whom in a queue both describe structured
  links between elements.
extractiveSummary: Sorting playing cards by suit or tracking who precedes whom in a queue both describe
  structured links between elements.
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
  - discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality
  - discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/sets-functions-and-relations/partial-orders-and-hasse-diagrams
  - discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Relations and equivalence classes

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Sets, functions, and relations on [Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Sorting playing cards by suit or tracking who precedes whom in a queue both describe structured links between elements. In general, a **binary relation** from set A to set B is any subset of A × B; when A = B, a **binary relation** R on A is a subset of A × A, written a R b when (a, b) ∈ R. Relations on a set are classified by four properties: **reflexivity**, **symmetry**, **antisymmetry**, and **transitivity**. An **equivalence relation** satisfies reflexivity, symmetry, and transitivity, which automatically partitions A into disjoint **equivalence classes** [a] = {x ∈ A : x R a}.

## Core Rule

A relation R on A is an equivalence relation iff it is reflexive (∀a, aRa), symmetric (aRb → bRa), and transitive (aRb ∧ bRc → aRc). Two equivalence classes [a] and [b] are either identical (when aRb) or completely disjoint.

## Key Steps

1. For a relation R on a finite underlying set A = {a₁, ..., aₙ}, represent R as a directed graph (vertices in A with arrow a → b when (a, b) ∈ R) or an n × n 0/1 adjacency matrix M (one row and column per element of A, setting Mᵢⱼ = 1 when (aᵢ, aⱼ) ∈ R and Mᵢⱼ = 0 otherwise) and apply the reference checks in the table below.
2. To prove a property on an infinite set, pick arbitrary domain elements (such as a ∈ A for reflexivity, or a, b ∈ A with a R b for symmetry) and deduce the required relation directly from the rule defining R.
3. To disprove a property, supply one concrete counterexample (such as one missing (a, a) for reflexivity, one one-way pair (a, b) for symmetry, or one chain a R b and b R c with ~(a R c) for transitivity).
4. Test antisymmetry independently of symmetry by checking whether any two distinct elements a ≠ b satisfy both a R b and b R a (equality satisfies both symmetry and antisymmetry).
5. Once reflexivity, symmetry, and transitivity all hold, group elements into equivalence classes [a] = {x ∈ A : x R a} and confirm the distinct classes are nonempty, pairwise disjoint, and cover all of A.

## Watch Out

Assuming 'antisymmetric' means 'not symmetric' (equality satisfies both), or treating a reflexive and symmetric 'closeness' relation as an equivalence relation without verifying transitivity.

## Diagrams

![Parity equivalence on {1, 2, 3, 4}](./assets/diagrams/relations-and-equivalence-classes-picture-1.svg)

## Connections

- **Interactive lesson:** [Relations and equivalence classes on Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes.md)
- **Previous in unit:** [Functions, bijections, and infinity](./functions-bijections-and-cardinality.md)
- **Next in unit:** [Partial orders and Hasse diagrams](./partial-orders-and-hasse-diagrams.md)
- **Builds on:** [Sets, operations, and power sets](../../discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md) — Defining binary relations on A as subsets of the Cartesian product A × A
- **Comes back in:** [Partial orders and Hasse diagrams](../../discrete-mathematics/sets-functions-and-relations/partial-orders-and-hasse-diagrams.md) — Replacing symmetry with antisymmetry while retaining reflexivity and transitivity to build posets
- **Comes back in:** [Modular arithmetic and the CRT](../../discrete-mathematics/number-theory-and-modular-arithmetic/modular-arithmetic-and-crt.md) — Viewing congruence modulo m as an equivalence relation partitioning ℤ into m residue classes
