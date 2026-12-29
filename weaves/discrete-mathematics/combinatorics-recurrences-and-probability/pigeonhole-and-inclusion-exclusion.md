---
id: f6d3ef1a-10e0-5a68-ab34-e1692163c147
slug: pigeonhole-and-inclusion-exclusion
title: Pigeonhole and inclusion-exclusion
summary: Pull 3 socks from a drawer holding only 2 colors and at least two must match; count students
  in choir or band and anyone in both clubs gets counted twice until you subtract the overlap.
extractiveSummary: Pull 3 socks from a drawer holding only 2 colors and at least two must match; count
  students in choir or band and anyone in both clubs gets counted twice until you subtract the overlap.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - combinatorics-recurrences-and-probability
tags:
- combinatorics-recurrences-and-probability
- discrete-mathematics
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth
  - discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths
  - discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Pigeonhole and inclusion-exclusion

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Combinatorics and probability on [Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Pull 3 socks from a drawer holding only 2 colors and at least two must match; count students in choir or band and anyone in both clubs gets counted twice until you subtract the overlap. The **Pigeonhole Principle** generalizes the sock drawer: placing N objects into k containers forces at least one container to hold at least ceil(N / k) objects, where the ceiling ceil(x) rounds x up to the next integer when x has a fractional part and leaves an integer x unchanged (for instance, ceil(10 / 3) = 4 and ceil(12 / 3) = 4). The **Principle of Inclusion-Exclusion (PIE)** generalizes overlapping groups: it computes the exact size of a union by alternating addition and subtraction across single sets, pairs, triples, and higher intersections.

## Core Rule

Generalized Pigeonhole: N objects in k boxes ⇒ some box holds ≥ ceil(N / k) objects. Inclusion-Exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|, and |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|.

## Key Steps

1. For Pigeonhole proofs, define clearly what counts as a 'pigeon' (objects N) and what counts as a 'hole' (equivalence classes or buckets k).
2. To guarantee at least m objects in one hole, solve ceil(N / k) ≥ m, which holds iff N ≥ k(m − 1) + 1 (the worst-case 'm − 1 per box plus 1 more' rule).
3. For Inclusion-Exclusion on 'none of conditions A, B, C hold', define the bad sets A, B, C, compute |A ∪ B ∪ C| with alternating signs, and subtract from the total universe |U|.
4. Check signs carefully: intersections of an odd number of sets carry +, and intersections of an even number of sets carry −.
5. Use PIE for derangements Dₙ (permutations with zero fixed points): Dₙ = n! · ∑_{k=0}^{n} [[(−1)^{k}|k!]].

## Watch Out

Computing k · m instead of k(m − 1) + 1 for worst-case pigeonhole draws, or forgetting to flip the sign back to PLUS for the triple intersection in 3-set PIE.

## Diagrams

![5 pigeons into 4 holes](./assets/diagrams/pigeonhole-and-inclusion-exclusion-picture-1.svg)

## Connections

- **Interactive lesson:** [Pigeonhole and inclusion-exclusion on Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion.md)
- **Previous in unit:** [Counting, permutations, combinations](./counting-permutations-and-combinations.md)
- **Next in unit:** [Recurrences and asymptotic growth](./recurrences-and-asymptotic-growth.md)
- **Builds on:** [Counting, permutations, combinations](../../discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations.md) — Multiplying binomial coefficients C(m, j) by intersection counts inside symmetric inclusion-exclusion formulas
- **Comes back in:** [Graphs, degrees, and Euler paths](../../discrete-mathematics/graphs-trees-and-automata/graphs-degrees-and-paths.md) — Applying the pigeonhole principle to prove degree collisions in simple graphs
- **Comes back in:** [Finite automata and regular languages](../../discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages.md) — Applying the pigeonhole principle to prove finite automata cannot recognize {0^{n}1^{n}}
