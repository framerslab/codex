---
id: f9213577-1d41-595c-8fbe-ecd82988a62f
slug: recurrences-and-asymptotic-growth
title: Recurrences and asymptotic growth
summary: Picture tracking a savings balance computed each month from the two prior months, or counting
  how many page-splits find a name in a sorted phone book.
extractiveSummary: Picture tracking a savings balance computed each month from the two prior months, or
  counting how many page-splits find a name in a sorted phone book.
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
  - discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion
  - discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants
  - college-algebra/sequences/recursive-formulas
  - computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/combinatorics-recurrences-and-probability/discrete-probability-and-tail-bounds
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Recurrences and asymptotic growth

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Combinatorics and probability on [Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture tracking a savings balance computed each month from the two prior months, or counting how many page-splits find a name in a sorted phone book. A **recurrence relation** defines each term of a sequence, or the work of a recursive algorithm, from smaller earlier terms. When a sequence updates by adding fixed multiples of its previous two terms, testing exponential growth factors turns the recurrence into an algebraic equation whose **characteristic roots** yield a direct closed-form formula. When a recursive algorithm instead splits an input into equal-sized smaller subproblems and combines their answers with polynomial work (stopping at a constant-cost base case), comparing how fast the subproblem count grows against the combining work classifies total runtime through the **Master Theorem**. Another approach encodes an entire sequence into one algebraic series whose n-th coefficient stores the n-th term, called an ordinary generating function. Finally, to compare how runtimes scale on huge inputs while ignoring hardware speedups and small-input noise, **Big-O** sets a long-run upper ceiling, **Big-Omega** sets a long-run lower floor, and **Big-Theta** pins down the tight long-run growth class.

## Core Rule

For a second-order recurrence aₙ = c₁a_{n − 1} + c₂a_{n − 2} with c₂ ≠ 0 and real characteristic roots (c₁² + 4c₂ ≥ 0), solve r² − c₁r − c₂ = 0: distinct real roots (c₁² + 4c₂ > 0) give aₙ = αr₁^{n} + βr₂^{n}, and a repeated nonzero real root r ≠ 0 (c₁² + 4c₂ = 0) gives aₙ = (α + βn)r^{n} (complex conjugate roots when c₁² + 4c₂ < 0 use the same distinct-root formula over ℂ and are outside this lesson's real-root examples; if c₂ = 0, use aₙ = c₁a_{n − 1} directly for n ≥ 2 with the given a₀ and a₁). For T(n) = aT(n/b) + Θ(n^{d}) with a ≥ 1, b > 1, d ≥ 0, and constant-cost base case, compare log_{b} a with d (Master Theorem). f(n) = O(g(n)) iff there exist c > 0 and n₀ such that |f(n)| ≤ c|g(n)| for all n ≥ n₀.

## Key Steps

1. Classify the recurrence by how the argument shrinks before picking a tool: additive index shifts (such as aₙ depending linearly on a_{n − 1} and a_{n − 2} with constant coefficients) call for the characteristic-root strategy below or generating functions, whereas multiplicative input resizing (such as T(n) calling T(n/b) with a combine cost) calls for a recursion tree or the Master Theorem.
2. Check generating-function intuition: define the ordinary generating function as the formal power series G(x) = ∑_{n=0}^{∞} aₙ x^{n}, then multiply a recurrence such as aₙ = r a_{n − 1} (for n ≥ 1) by x^{n} and sum from n = 1 to ∞. On the left, ∑_{n=1}^{∞} aₙ x^{n} omits only the n = 0 term a₀, so it equals G(x) − a₀; on the right, factoring out rx and setting m = n − 1 reindexes ∑_{n=1}^{∞} r a_{n − 1} x^{n} into rx ∑_{m=0}^{∞} a_{m} x^{m} = rx G(x). Equating both sides yields (1 − rx)G(x) = a₀, so G(x) = [[a₀|1 − rx]] = a₀ ∑_{n=0}^{∞} r^{n} x^{n} (formally valid for every r without requiring |rx| < 1 because multiplying (1 − rx) · ∑_{n=0}^{∞} r^{n} x^{n} yields constant term 1 and coefficient r^{n} − r · r^{n − 1} = 0 on every x^{n} for n ≥ 1).
3. For divide-and-conquer T(n) = aT(n/b) + Θ(n^{d}) with a ≥ 1, b > 1, d ≥ 0, positive asymptotic work, and n over powers of b (or floor/ceiling rounding with a constant-cost base case covering all small n ≤ n₀ so that every n > n₀ strictly shrinks under ceil(n/b) < n), compare branching exponent log_{b} a against combine cost d: d > log_{b} a gives Θ(n^{d}); d = log_{b} a gives Θ(n^{d} log n); d < log_{b} a gives Θ(n^{log_{b} a}).
4. To prove an asymptotic bound directly, pick a threshold n₀ past any small-n sign flips and bound lower-order terms by fractions or multiples of the leading term: replace lower-order terms upward to exhibit an upper witness c for O(g(n)), absorb subtracted lower-order terms into a fraction of the leading term to exhibit a lower witness c' > 0 for Ω(g(n)) (|f(n)| ≥ c'|g(n)| for all n ≥ n₀), and pair both witnesses for Θ(g(n)).
5. Rank functions along the asymptotic growth ladder (holding eventually for sufficiently large n; e.g., 2³ = 8 > 3! = 6 at n = 3, whereas 2^{n} < n! for every n ≥ 4): 1 < log n < n < n log n < n² < 2^{n} < n!.

## Watch Out

Writing aₙ = αr^{n} + βr^{n} when r is a repeated characteristic root (which collapses to one term (α + β)r^{n} and cannot match arbitrary initial conditions whenever a₁ ≠ ra₀), or thinking Big-O means 'exact runtime' instead of an asymptotic upper bound.

## Diagrams

![Growth rates: n, n log2 n, and n^2](./assets/diagrams/recurrences-and-asymptotic-growth-picture-1.svg)

## Connections

- **Interactive lesson:** [Recurrences and asymptotic growth on Quarry School](https://quarry.school/courses/discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/combinatorics-recurrences-and-probability/recurrences-and-asymptotic-growth.md)
- **Previous in unit:** [Pigeonhole and inclusion-exclusion](./pigeonhole-and-inclusion-exclusion.md)
- **Next in unit:** [Discrete probability and tail bounds](./discrete-probability-and-tail-bounds.md)
- **Builds on:** [Strong induction and invariants](../../discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md) — Verifying closed-form solutions of multi-term recurrences via strong induction
- **Builds on:** [Recursive formulas](../../college-algebra/sequences/recursive-formulas.md) — Solving recursively defined sequences into closed-form formulas via characteristic roots
- **Builds on:** [Compare work as the collection doubles](../../computer-science-foundations/search-sort-and-cost/compare-work-as-the-collection-doubles.md) — Formalizing algorithm scaling comparisons with Big-O, Big-Omega, Big-Theta, and the Master Theorem
