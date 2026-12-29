---
id: 11ea9178-3f8d-5477-9ec3-fb9b0344feef
slug: strong-induction-and-invariants
title: Strong induction and invariants
summary: Splitting a chocolate bar or factoring a number into smaller pieces often reaches back several
  steps instead of only one.
extractiveSummary: Splitting a chocolate bar or factoring a number into smaller pieces often reaches back
  several steps instead of only one.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - proof-techniques-and-induction
tags:
- discrete-mathematics
- distilled-summary
- mathematics
- proof-techniques-and-induction
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/proof-techniques-and-induction/mathematical-induction
  - discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization
  - discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth
  - discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Strong induction and invariants

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Proof techniques and induction on [Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Splitting a chocolate bar or factoring a number into smaller pieces often reaches back several steps instead of only one. **Strong induction** strengthens the inductive hypothesis to assume P(b), P(b + 1), ..., P(k) all hold simultaneously when proving P(k + 1); this makes multi-step lookbacks direct, though ordinary induction can prove the same result using the cumulative predicate 'P(j) holds for every j from b through k'. Closely allied are the **well-ordering principle**, **structural induction** on recursively defined objects like trees, and **loop invariants** for proving algorithms correct.

## Core Rule

In strong induction, verify enough base cases so every step looks back into covered values (for a uniform lookback of distance r, b, ..., b + r − 1 suffices), assume P(j) holds for all b ≤ j ≤ k, and prove P(k + 1). For a loop invariant I, prove Initialization (before loop), Maintenance (I ∧ guard ⇒ I after body), and the exit step (I ∧ ~guard ⇒ postcondition) for partial correctness, plus a halting proof for total correctness.

## Key Steps

1. Inspect which earlier indices P(k + 1) depends on (for example, k − 2 for a 3-cent stamp, or divisors a, b < k + 1 for factoring) and verify enough base cases so every later step looks back into covered values ≥ b.
2. Fix an arbitrary integer k at or above the last base case and state the strong inductive hypothesis: 'Assume P(j) holds for every integer j with b ≤ j ≤ k.'
3. Derive P(k + 1) using whichever covered cases P(j) (b ≤ j ≤ k) the structure needs, then conclude that P(n) holds for every integer n ≥ b.
4. For structural induction on recursively defined sets (strings or binary trees), prove P for every base object and prove every constructor preserves P; because every object is built from base objects in finitely many constructor steps, P holds across the entire set.
5. To design a loop invariant, trace the first few iterations and express how each changing variable (such as an accumulator res and counter i) records the work completed so far (for example, res = a^{i} with 0 ≤ i ≤ n); verify Initialization and Maintenance to establish the invariant, combine the invariant with the negated guard (exit step) for partial correctness, and add a halting proof (such as a nonnegative integer halting variant) when proving total correctness.

## Watch Out

Checking only one base case in a strong induction proof whose step reaches back two or three positions, leaving a gap where the lookback index falls below the starting bound b.

## Diagrams

![Strong induction on composite factors](./assets/diagrams/strong-induction-and-invariants-picture-1.svg)

## Connections

- **Interactive lesson:** [Strong induction and invariants on Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md)
- **Previous in unit:** [Mathematical induction](./mathematical-induction.md)
- **Builds on:** [Mathematical induction](../../discrete-mathematics/proof-techniques-and-induction/mathematical-induction.md) — Extending base-and-step induction so the hypothesis covers every smaller index from b through k
- **Builds on:** [Contrapositive and contradiction](../../discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction.md) — Pairing proof by contradiction with minimal counterexamples under the Well-Ordering Principle
- **Comes back in:** [Divisibility and prime factorization](../../discrete-mathematics/number-theory-and-modular-arithmetic/divisibility-and-prime-factorization.md) — Building on strong induction's existence proof of prime factorization to establish the Fundamental Theorem of Arithmetic
- **Comes back in:** [Recurrences and asymptotic growth](../../discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth.md) — Verifying closed-form solutions of multi-term recurrences via strong induction
- **Comes back in:** [Trees, BFS/DFS, and spanning trees](../../discrete-mathematics/graphs-trees-and-automata/trees-traversals-and-spanning-trees.md) — Using structural induction to prove recursive invariants such as L = I + 1 on full binary trees
