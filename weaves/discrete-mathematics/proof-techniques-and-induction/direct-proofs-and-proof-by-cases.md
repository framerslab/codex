---
id: 5d79f3fb-3c59-596b-a5b3-8f8d15235d6d
slug: direct-proofs-and-proof-by-cases
title: Direct proofs and proof by cases
summary: Confirming that every vehicle meeting a route's entry rule clears every bridge requires reasoning
  over all eligible vehicles, not checking a handful of runs.
extractiveSummary: Confirming that every vehicle meeting a route's entry rule clears every bridge requires
  reasoning over all eligible vehicles, not checking a handful of runs.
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
  - discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers
  - computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction
  - discrete-mathematics/proof-techniques-and-induction/mathematical-induction
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Direct proofs and proof by cases

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Proof techniques and induction on [Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Confirming that every vehicle meeting a route's entry rule clears every bridge requires reasoning over all eligible vehicles, not checking a handful of runs. A **direct proof** establishes an implication P → Q by assuming P holds for an arbitrary eligible element and deriving Q step by step using relevant definitions, established results, and valid deductions. When one formula splits naturally across subsets of the elements satisfying P, **proof by cases** verifies Q on every exhaustive branch, while a single **counterexample** suffices to disprove a universal claim.

## Core Rule

To prove ∀x (P(x) → Q(x)) directly, fix an arbitrary x satisfying P(x) and derive Q(x) from definitions. To split into cases C₁ ∨ ... ∨ Cₙ, cover every x satisfying P(x) and derive Q(x) in each case while retaining P(x) as a hypothesis.

## Key Steps

1. Identify the exact hypothesis P(x) and target conclusion Q(x) of the claim.
2. Fix an arbitrary element (such as 'Let n ∈ ℤ be odd') without picking a concrete number.
3. Unpack definitions into equations (for example, n = 2k + 1 for some k ∈ ℤ) using distinct variable letters for independent objects.
4. When an expression behaves differently by sign, parity, or remainder, split along its natural branch points (such as x ≥ 0 vs x < 0 for |x|, or residue classes mod d) so each branch simplifies cleanly without losing boundary points like 0.
5. Rewrite the result in the exact form required by Q(x) and cite closure properties of the domain.

## Watch Out

Proving by example (checking n = 1, 2, 3 and declaring 'therefore true for all n') or reasoning backward by starting with the conclusion Q and reaching a tautology like 0 = 0.

## Diagrams

![Direct proof and case analysis](./assets/diagrams/direct-proofs-and-proof-by-cases-picture-1.svg)

## Connections

- **Interactive lesson:** [Direct proofs and proof by cases on Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases.md)
- **Next in unit:** [Contrapositive and contradiction](./contrapositive-and-contradiction.md)
- **Builds on:** [Predicate logic and quantifiers](../../discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers.md) — Proving universal implications for arbitrary domain elements and disproving them with one counterexample
- **Builds on:** [Check a procedure against a counterexample](../../computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample.md) — Refuting universal claims by exhibiting one concrete input satisfying hypotheses while failing the conclusion
- **Comes back in:** [Contrapositive and contradiction](../../discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction.md) — Executing the contrapositive direction directly once ~Q is unpacked into algebraic definitions
- **Comes back in:** [Mathematical induction](../../discrete-mathematics/proof-techniques-and-induction/mathematical-induction.md) — Proving the inductive step P(k) → P(k + 1) for an arbitrary k ≥ b using direct proof, cases, or another valid method
