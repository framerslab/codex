---
id: 32e6ba26-30e7-540e-8a05-e189b301e893
slug: predicate-logic-and-quantifiers
title: Predicate logic and quantifiers
summary: 'Checking whether every key on a ring fits a lock or whether at least one key fits goes beyond
  fixed single claims: here the ring of keys serves as the **domain of discourse** (the collection of
  values a variable x can...'
extractiveSummary: 'Checking whether every key on a ring fits a lock or whether at least one key fits
  goes beyond fixed single claims: here the ring of keys serves as the **domain of discourse** (the collection
  of values a variable x can...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - propositional-and-predicate-logic
tags:
- discrete-mathematics
- distilled-summary
- mathematics
- propositional-and-predicate-logic
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction
  - discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Predicate logic and quantifiers

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Logic and Boolean algebra on [Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Checking whether every key on a ring fits a lock or whether at least one key fits goes beyond fixed single claims: here the ring of keys serves as the **domain of discourse** (the collection of values a variable x can take). **Predicate logic** generalizes propositions by introducing **predicates** P(x) over a chosen domain together with two quantifiers: the **universal quantifier** (∀x, meaning 'for every x') and the **existential quantifier** (∃x, meaning 'there exists at least one x'). Quantifier order matters: 'for every integer x there exists an integer y with y > x' is True, whereas reversing the quantifiers makes it False.

## Core Rule

Universal claims ∀x P(x) fail on a single counterexample, while existential claims ('there exists x with P(x)') succeed on a single witness. Negating a quantifier flips it and negates the predicate: ~(∀x P(x)) ⇔ 'there exists x with ~P(x)'.

## Key Steps

1. Name the domain of discourse explicitly (such as ℕ, ℤ, or ℝ), because the same quantified sentence can change truth value across domains.
2. Pair ∀ with implication (→) when restricting to a subdomain: over ℤ, 'All primes above 2 are odd' becomes ∀x ∈ ℤ ((Prime(x) ∧ x > 2) → Odd(x)).
3. Pair an existential claim with conjunction (∧) when restricting: over ℤ, 'Some even number is prime' becomes ∃x ∈ ℤ (Even(x) ∧ Prime(x)).
4. Read nested quantifiers strictly from left to right: inner variables may depend on outer variables, never the reverse.
5. Push negation past each quantifier one at a time, flipping universal to existential and existential to universal.

## Watch Out

Pairing an existential quantifier with implication (→) instead of conjunction (∧) when requiring a witness to satisfy both a class restriction and a property, or assuming that swapping ∀x and 'there exists y' keeps the same meaning.

## Diagrams

![Quantifier negation flip](./assets/diagrams/predicate-logic-and-quantifiers-picture-1.svg)

## Connections

- **Interactive lesson:** [Predicate logic and quantifiers on Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers.md)
- **Previous in unit:** [Propositional logic and truth tables](./propositional-logic-and-truth-tables.md)
- **Next in unit:** [Rules of inference and deduction](./rules-of-inference-and-deduction.md)
- **Builds on:** [Propositional logic and truth tables](../../discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md) — Applying De Morgan's laws and implication negation ~(p → q) ⇔ p ∧ ~q inside quantified statements
- **Comes back in:** [Rules of inference and deduction](../../discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction.md) — Instantiating universal premises for concrete domain elements inside formal deductions
- **Comes back in:** [Direct proofs and proof by cases](../../discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases.md) — Proving universal implications for arbitrary domain elements and disproving them with one counterexample
