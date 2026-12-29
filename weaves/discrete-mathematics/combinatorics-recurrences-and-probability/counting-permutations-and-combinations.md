---
id: 02c63fe1-6d4f-5719-a89a-2ce7bcbbf85a
slug: counting-permutations-and-combinations
title: Counting, permutations, combinations
summary: Compare setting a 4-digit PIN (where 1234 and 4321 differ and digits may repeat), picking a 3-person
  committee (where swapping names changes nothing and nobody is picked twice), and sorting identical coins
  into named...
extractiveSummary: Compare setting a 4-digit PIN (where 1234 and 4321 differ and digits may repeat), picking
  a 3-person committee (where swapping names changes nothing and nobody is picked twice), and sorting
  identical coins into named...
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
  - discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion
  - discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Counting, permutations, combinations

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Combinatorics and probability on [Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Compare setting a 4-digit PIN (where 1234 and 4321 differ and digits may repeat), picking a 3-person committee (where swapping names changes nothing and nobody is picked twice), and sorting identical coins into named jars. **Combinatorics** counts such configurations using two bedrock principles: the **sum rule** (add counts of disjoint cases) and the **product rule** (multiply sequential stage counts when every stage offers a fixed number of choices across all histories that reach it; if stage counts vary, split into branches and add their totals). Asking whether order matters and whether repetition is allowed sorts counting tasks into four core models: ordered strings with repetition, **permutations**, **combinations**, and **stars and bars**, whose exact formulas appear in the rule and table below.

## Core Rule

Permutations (ordered, no repeat): P(n, k) = [[n!|(n − k)!]] for 0 ≤ k ≤ n (and 0 for k > n). Combinations (unordered, no repeat): C(n, k) = [[n!|k!(n − k)!]] for 0 ≤ k ≤ n (and 0 for k > n). Stars and bars (n ≥ 0 identical items into k ≥ 1 labeled bins that may be empty): C(n + k − 1, k − 1). Binomial Theorem: (x + y)^{n} = ∑_{k=0}^{n} C(n, k) x^{n − k} y^{k} for integer n ≥ 0 (expanding n copies of (x + y) yields one x^{n − k} y^{k} term for each of the C(n, k) ways to choose which k of the n factors supply y and let the other n − k factors supply x).

## Key Steps

1. Identify the most constrained choices first (such as a nonzero leading digit, a required ending bit, or minimum variable shifts xᵢ ≥ cᵢ), lock them in or shift variables before applying a standard formula, and check whether each remaining stage offers the same number of options regardless of earlier choices (even if the specific available options change, as in permutations).
2. When a later stage's option count depends on an earlier choice (for example, counting 3-digit numbers with distinct digits that end in an even digit, where ending in 0 leaves 9 first-digit choices while ending in 2, 4, 6, or 8 leaves 8), split the task into disjoint branches whose stage counts stay constant, multiply within each branch, and add the branch totals.
3. For anagrams of n = n₁ + n₂ + ... + n_{r} total letters having repeated-letter counts n₁, ..., n_{r}, divide total orderings n! by n₁! n₂! ... n_{r}! (multinomial coefficient).
4. To turn a row of n identical stars and k − 1 divider bars into a nonnegative solution tuple (x₁, ..., x_{k}) summing to n: if k = 1, there are 0 bars and all n stars go into the sole bin (giving the unique solution x₁ = n); for k ≥ 2, read x₁ as the stars left of bar 1, each middle xᵢ as the stars between bars i − 1 and i, and x_{k} as the stars right of bar k − 1 (two adjacent bars or a bar at either end encode a 0, as in '★★||★' for (2, 0, 1) and '|★★★|' for (0, 3, 0)).
5. Verify binomial identities combinatorially by counting one set two different ways (double counting), such as ∑_{k=0}^{n} C(n, k) = 2^{n}.

## Watch Out

Constructing an unordered set that requires 'at least one' special element by picking one special element first and filling the remaining slots freely (which secretly imposes a distinguished role where none exists; by contrast, picking a committee and then picking its chair IS valid because the chair truly is a distinguished role).

## Diagrams

![Binomial row C(6, k), sum = 64](./assets/diagrams/counting-permutations-and-combinations-picture-1.svg)

## Connections

- **Interactive lesson:** [Counting, permutations, combinations on Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/counting-permutations-and-combinations.md)
- **Next in unit:** [Pigeonhole and inclusion-exclusion](./pigeonhole-and-inclusion-exclusion.md)
- **Builds on:** [Sets, operations, and power sets](../../discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md) — Relating binomial coefficient sums to the total number of subsets in a power set
- **Comes back in:** [Pigeonhole and inclusion-exclusion](../../discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion.md) — Multiplying binomial coefficients C(m, j) by intersection counts inside symmetric inclusion-exclusion formulas
- **Comes back in:** [Discrete probability and tail bounds](../../discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds.md) — Using binomial coefficients C(n, k) to build the Binomial(n, p) probability distribution
