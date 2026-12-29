---
id: 34bd3f6a-61fe-5d6e-830f-1685a13eb808
slug: functions-bijections-and-cardinality
title: Functions, bijections, and infinity
summary: 'Assigning stadium seats to ticket holders illustrates three mapping benchmarks: a function f
  : A → B is **injective** (one-to-one) when distinct inputs produce distinct outputs (no two guests share
  a seat)...'
extractiveSummary: 'Assigning stadium seats to ticket holders illustrates three mapping benchmarks: a
  function f : A → B is **injective** (one-to-one) when distinct inputs produce distinct outputs (no two
  guests share a seat)...'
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
  - discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets
  - discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/sets-functions-and-relations/relations-and-equivalence-classes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Functions, bijections, and infinity

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Sets, functions, and relations on [Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Assigning stadium seats to ticket holders illustrates three mapping benchmarks: a function f : A → B is **injective** (one-to-one) when distinct inputs produce distinct outputs (no two guests share a seat), **surjective** (onto) when every b ∈ B is hit (no seat stays empty), and **bijective** when both hold. Two sets share the same **cardinality** when a bijection pairs them, revealing that ℕ, ℤ, and ℚ are **countably infinite**, while Cantor's diagonal argument proves ℝ is **uncountable**.

## Core Rule

To prove f is injective, assume f(x₁) = f(x₂) and deduce x₁ = x₂. To prove f is surjective, fix any y ∈ B and exhibit x ∈ A with f(x) = y. A set A is countable iff there is an injection A → ℕ. Cardinalities compare by writing |A| ≤ |B| when an injection A → B exists and |A| < |B| when an injection exists but no bijection does; Cantor's theorem shows |A| < |P(A)| for every set A.

## Key Steps

1. To test for a collision (disproving injectivity), scan f for symmetries or many-to-one steps (such as even powers where f(−1) = f(1), absolute values, or remainders) and exhibit two distinct inputs x₁ ≠ x₂ in A with f(x₁) = f(x₂); otherwise prove injectivity using the algebraic test in the rule.
2. Check surjectivity by fixing an arbitrary y ∈ B, solving f(x) = y for x, and confirming that x actually lies inside the domain A.
3. Verify a bijection by proving both injectivity and surjectivity, or by constructing an explicit two-sided inverse g : B → A with g(f(x)) = x and f(g(y)) = y.
4. Prove a set is countably infinite by displaying a bijection with ℕ: for ℚ, list positive integer pairs (p, q) in order of increasing sum s = p + q (s = 2, 3, 4, ...), breaking ties within each sum block by increasing numerator p, and keep only pairs whose greatest common divisor satisfies gcd(p, q) = 1 (because every positive rational has a unique lowest-terms fraction with positive numerator and denominator sharing no common factor above 1); then place 0 first and interleave each positive reduced fraction with its negative.
5. Prove uncountability of ℝ by Cantor diagonalization: assume every real in (0, 1) is listed as r₁, r₂, ..., then construct d = 0.d₁d₂... ∈ (0, 1) by setting dₙ = 7 when the n-th decimal digit of rₙ is 3, and dₙ = 3 otherwise. Because the only real numbers with two distinct decimal expansions are terminating decimals and their repeating-9 equivalents (like 0.5000... = 0.4999...), avoiding 0 and 9 guarantees d ∈ (0, 1) has a unique decimal expansion and cannot equal any listed rₙ.

## Watch Out

Forgetting to verify that a candidate preimage x actually lives inside the domain A during a surjectivity proof, or claiming ℚ is uncountable merely because fractions sit densely between integers.

## Diagrams

![Cantor diagonal construction](./assets/diagrams/functions-bijections-and-cardinality-picture-1.svg)

## Connections

- **Interactive lesson:** [Functions, bijections, and infinity on Quarry School](https://quarry.school/courses/discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality.md)
- **Previous in unit:** [Sets, operations, and power sets](./sets-operations-and-power-sets.md)
- **Next in unit:** [Relations and equivalence classes](./relations-and-equivalence-classes.md)
- **Builds on:** [Sets, operations, and power sets](../../discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md) — Comparing cardinalities of sets and their power sets via Cantor's theorem
- **Builds on:** [Contrapositive and contradiction](../../discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction.md) — Constructing a diagonal element by contradiction to prove ℝ and P(ℕ) are uncountable
