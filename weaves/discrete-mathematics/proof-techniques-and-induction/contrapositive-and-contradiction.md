---
id: b4105bc4-0be2-5c3f-8599-531c636b63cb
slug: contrapositive-and-contradiction
title: Contrapositive and contradiction
summary: 'Sometimes the clearest way to verify a rule like ''if the alarm sounded during the interval,
  a door opened during that interval'' is to show its exact contrapositive: ''if no door opened during
  the interval, then the...'
extractiveSummary: 'Sometimes the clearest way to verify a rule like ''if the alarm sounded during the
  interval, a door opened during that interval'' is to show its exact contrapositive: ''if no door opened
  during the interval, then the...'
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
  - discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables
  - discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/proof-techniques-and-induction/mathematical-induction
  - discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants
  - discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Contrapositive and contradiction

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Proof techniques and induction on [Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Sometimes the clearest way to verify a rule like 'if the alarm sounded during the interval, a door opened during that interval' is to show its exact contrapositive: 'if no door opened during the interval, then the alarm did not sound during that interval.' When a direct proof stalls on an awkward hypothesis like 'n² is even', indirect methods switch to a more workable starting assumption and reason forward from it. A **proof by contrapositive** proves P → Q by swapping and negating the statements (assuming ~Q and deriving ~P). A **proof by contradiction** proves any statement S by assuming ~S and deriving an impossible contradiction, as in the classic proofs that √{2} is irrational and infinitely many primes exist.

## Core Rule

For P → Q, try contrapositive (~Q → ~P) whenever ~Q unpacks more cleanly than P. For contradiction, assume ~S and derive a contradiction R ∧ ~R when proving a general statement S (for S = P → Q, the negation is P ∧ ~Q), which fits statements like 'irrational', 'no solution exists', or 'infinitely many'.

## Key Steps

1. Check whether negating Q gives a clean algebraic handle (for instance, 'not even' gives n = 2k + 1).
2. For contrapositive, declare 'We prove the contrapositive: assume ~Q' and reason directly until you reach ~P.
3. For contradiction, declare 'Suppose for the sake of contradiction that ~S' (for P → Q, assume P ∧ ~Q).
4. Deduce consequences until two statements directly clash (such as 'gcd(a, b) = 1' and '2 divides both a and b').
5. Close explicitly: 'This contradiction shows that the assumption is false, so the original claim holds.'

## Watch Out

In Euclid's proof of infinitely many primes, claiming that N = p₁p₂···pₙ + 1 itself must be prime. N can be composite (for example, 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509); what matters is that every prime factor of N is missing from the finite list.

## Diagrams

![Three proof paths for P -> Q](./assets/diagrams/contrapositive-and-contradiction-picture-1.svg)

## Connections

- **Interactive lesson:** [Contrapositive and contradiction on Quarry School](https://quarry.school/courses/discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction.md)
- **Previous in unit:** [Direct proofs and proof by cases](./direct-proofs-and-proof-by-cases.md)
- **Next in unit:** [Mathematical induction](./mathematical-induction.md)
- **Builds on:** [Propositional logic and truth tables](../../discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md) — Using contrapositive equivalence (~Q → ~P) and implication negation (P ∧ ~Q) as indirect proof frameworks
- **Builds on:** [Direct proofs and proof by cases](../../discrete-mathematics/proof-techniques-and-induction/direct-proofs-and-proof-by-cases.md) — Executing the contrapositive direction directly once ~Q is unpacked into algebraic definitions
- **Comes back in:** [Strong induction and invariants](../../discrete-mathematics/proof-techniques-and-induction/strong-induction-and-invariants.md) — Pairing proof by contradiction with minimal counterexamples under the Well-Ordering Principle
- **Comes back in:** [Functions, bijections, and infinity](../../discrete-mathematics/sets-functions-and-relations/functions-bijections-and-cardinality.md) — Constructing a diagonal element by contradiction to prove ℝ and P(ℕ) are uncountable
