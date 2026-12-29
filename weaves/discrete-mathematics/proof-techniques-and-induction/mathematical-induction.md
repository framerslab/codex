---
id: a559a5d1-b7e1-57a5-8243-ef66943f56f9
slug: mathematical-induction
title: Mathematical induction
summary: 'Climbing an infinite staircase requires two assurances: you can step onto the first stair, and
  from any stair you can reach the next.'
extractiveSummary: 'Climbing an infinite staircase requires two assurances: you can step onto the first
  stair, and from any stair you can reach the next.'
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
  - discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction
  - discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Mathematical induction

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Proof techniques and induction on [Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/mathematical-induction/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/mathematical-induction.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Climbing an infinite staircase requires two assurances: you can step onto the first stair, and from any stair you can reach the next. **Mathematical induction** turns that same idea into a proof method for integer-indexed statements P(n), anchoring at a **base case** P(b) and advancing via an **inductive step** powered by an **inductive hypothesis** to lock P(n) true for every integer from b upward.

## Core Rule

To prove ∀n ≥ b, P(n): (1) prove P(b) holds (base case), and (2) fix an arbitrary k ≥ b, assume P(k) (inductive hypothesis), and prove P(k + 1) (inductive step).

## Key Steps

1. Write out the predicate P(n) clearly as a true/false proposition about n (such as an equation, inequality, divisibility claim, or structural property), never a bare expression.
2. Base case: verify that the proposition P(b) holds at the starting integer n = b (evaluating both sides independently for an equation, or checking the definition directly for other claims).
3. Inductive hypothesis: write 'Assume for an arbitrary integer k ≥ b that P(k) holds.'
4. Inductive step: derive P(k + 1) from P(k) by any valid argument (such as rewriting one side of P(k + 1) to expose P(k) and substituting, or applying definitions and bounds).
5. Verify that your step works for every k ≥ b, including the first transition k = b → b + 1.

## Watch Out

Omitting the base case (without it you can 'prove' the false claim n = n + 1, because k = k + 1 implies k + 1 = k + 2) or letting the inductive step silently fail at the very first transition k = 1 → 2.

## Diagrams

![Triangular sum S(n) = n(n+1)/2](./assets/diagrams/mathematical-induction-picture-1.svg)

## Connections

- **Interactive lesson:** [Mathematical induction on Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/mathematical-induction/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/mathematical-induction.md)
- **Previous in unit:** [Contrapositive and contradiction](./contrapositive-and-contradiction.md)
- **Next in unit:** [Strong induction and invariants](./strong-induction-and-invariants.md)
- **Builds on:** [Direct proofs and proof by cases](../../discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases.md) — Proving the inductive step P(k) → P(k + 1) for an arbitrary k ≥ b using direct proof, cases, or another valid method
- **Comes back in:** [Strong induction and invariants](../../discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md) — Extending base-and-step induction so the hypothesis covers every smaller index from b through k
