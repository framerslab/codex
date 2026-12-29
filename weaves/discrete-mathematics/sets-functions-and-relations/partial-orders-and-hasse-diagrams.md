---
id: 6824b9ba-481c-5e26-8cc2-4d6cb37cf316
slug: partial-orders-and-hasse-diagrams
title: Partial orders and Hasse diagrams
summary: Getting dressed or compiling software modules imposes a prerequisite order where some steps must
  come first while independent steps can run in either order.
extractiveSummary: Getting dressed or compiling software modules imposes a prerequisite order where some
  steps must come first while independent steps can run in either order.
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
  - discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Partial orders and Hasse diagrams

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Sets, functions, and relations on [Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/partial-orders-and-hasse-diagrams/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/partial-orders-and-hasse-diagrams.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Getting dressed or compiling software modules imposes a prerequisite order where some steps must come first while independent steps can run in either order. A **partial order** on a set A denotes a **reflexive**, **antisymmetric**, and **transitive** binary relation ≤, and the pair (A, ≤) forms a **partially ordered set (poset)** where some pairs may be incomparable, like 2 and 3 under divisibility (where a ∣ b means b = ak for some integer k). A **Hasse diagram** draws a finite poset upward without self-loops or transitive edges, and **topological sorting** extends any finite poset or directed acyclic graph (DAG) into a valid linear sequence.

## Core Rule

A relation ≤ on a set A is a partial order (making (A, ≤) a poset) when, for all a, b, c ∈ A: a ≤ a (reflexive), a ≤ b ∧ b ≤ a → a = b (antisymmetric), and a ≤ b ∧ b ≤ c → a ≤ c (transitive). Write a < b for the strict order meaning a ≤ b and a ≠ b; a Hasse diagram displays only covering relations, drawing an upward edge from a to b exactly when a < b and no intermediate element c satisfies a < c < b.

## Key Steps

1. Verify reflexivity, antisymmetry, and transitivity for the relation ≤, then form the strict order a < b from the rule (for example, proper divisibility a ∣ b with a ≠ b, or proper subset inclusion A ⊂ B).
2. Test whether every pair is comparable: if yes, the poset is a total order (chain); if at least one pair is incomparable, the poset is not totally ordered.
3. Build the Hasse diagram from bottom to top: place minimal elements on the lowest level, and draw upward edges only for the cover pairs defined in the rule.
4. Read extrema from the Hasse diagram by checking cover edges rather than row height (an isolated element on the bottom row is both minimal and maximal): minimal elements have no downward cover edges, maximal elements have no upward cover edges, and a least or greatest element lies below or above every other node.
5. Produce a topological sort of a finite poset by forming the directed graph of strict prerequisites (reflexive loops excluded), repeatedly picking a remaining vertex of in-degree 0 (no incoming prerequisite edge), appending it to the output, and removing it along with its outgoing edges.

## Watch Out

Drawing transitive shortcut edges (such as 1 → 12 or 2 → 12) in a Hasse diagram, or calling a minimal element 'the least element' when another incomparable minimal element exists.

## Diagrams

![Hasse diagram: divisors of 12](./assets/diagrams/partial-orders-and-hasse-diagrams-picture-1.svg)

## Connections

- **Interactive lesson:** [Partial orders and Hasse diagrams on Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/partial-orders-and-hasse-diagrams/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/partial-orders-and-hasse-diagrams.md)
- **Previous in unit:** [Relations and equivalence classes](./relations-and-equivalence-classes.md)
- **Builds on:** [Relations and equivalence classes](../../discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes.md) — Replacing symmetry with antisymmetry while retaining reflexivity and transitivity to build posets
