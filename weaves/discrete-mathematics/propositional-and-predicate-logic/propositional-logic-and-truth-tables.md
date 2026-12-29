---
id: 7542dbe7-bbb7-5de8-9c1c-3b500f589736
slug: propositional-logic-and-truth-tables
title: Propositional logic and truth tables
summary: 'Many everyday rulebooks, from entry badge checks to weather guarantees, build compound yes-or-no
  conditions from atomic true/false claims using five connectives: negation (~p), conjunction (p ∧ q),
  disjunction (p ∨ q)...'
extractiveSummary: 'Many everyday rulebooks, from entry badge checks to weather guarantees, build compound
  yes-or-no conditions from atomic true/false claims using five connectives: negation (~p), conjunction
  (p ∧ q), disjunction (p ∨ q)...'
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
  - computer-science-foundations/reason-with-true-and-false/fill-an-and-table
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers
  - discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction
  - discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms
  - discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction
  - discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Propositional logic and truth tables

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Logic and Boolean algebra on [Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Many everyday rulebooks, from entry badge checks to weather guarantees, build compound yes-or-no conditions from atomic true/false claims using five connectives: negation (~p), conjunction (p ∧ q), disjunction (p ∨ q), implication (p → q), and biconditional (p ↔ q). **Propositional logic** formalizes these truth-functional combinations, and a **truth table** lists all 2^{n} input combinations to test whether two formulas are **logically equivalent** (matching on every row), such as De Morgan's law ~(p ∧ q) ⇔ ~p ∨ ~q.

## Core Rule

An implication p → q is false only when p is True and q is False; p → q ⇔ ~p ∨ q ⇔ ~q → ~p. De Morgan's laws state ~(p ∧ q) ⇔ ~p ∨ ~q and ~(p ∨ q) ⇔ ~p ∧ ~q.

## Key Steps

1. Identify each atomic proposition and reserve 2^{n} rows for all combinations of True and False.
2. Evaluate inner parentheses and negations first, then conjunctions (∧), disjunctions (∨), implications (→), and biconditionals (↔); always parenthesize chained implications like (p → q) → r versus p → (q → r), because the two groupings have different truth tables.
3. Classify the final column: all True is a tautology, all False is a contradiction, and mixed entries form a contingency.
4. Compare two columns row by row to confirm logical equivalence (⇔), or transform one formula into the other with equivalence laws.
5. Distinguish p → q from its converse (q → p), inverse (~p → ~q), and equivalent contrapositive (~q → ~p).

## Watch Out

Assuming that an implication p → q implies its converse q → p, or claiming that p → q is False whenever p is False. When p is False, p → q is always True by definition.

## Diagrams

![Implication and its three variants](./assets/diagrams/propositional-logic-and-truth-tables-picture-1.svg)

## Connections

- **Interactive lesson:** [Propositional logic and truth tables on Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md)
- **Next in unit:** [Predicate logic and quantifiers](./predicate-logic-and-quantifiers.md)
- **Builds on:** [Fill an AND table](../../computer-science-foundations/reason-with-true-and-false/fill-an-and-table.md) — Building truth tables systematically for compound conjunctions, disjunctions, and implications
- **Comes back in:** [Predicate logic and quantifiers](../../discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers.md) — Applying De Morgan's laws and implication negation ~(p → q) ⇔ p ∧ ~q inside quantified statements
- **Comes back in:** [Rules of inference and deduction](../../discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction.md) — Grounding modus ponens and modus tollens on the single falsifying row of implication
- **Comes back in:** [Boolean algebra and normal forms](../../discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms.md) — Translating propositional connectives and truth tables into Boolean algebra and canonical normal forms
- **Comes back in:** [Contrapositive and contradiction](../../discrete-mathematics/proof-techniques-and-induction/contrapositive-and-contradiction.md) — Using contrapositive equivalence (~Q → ~P) and implication negation (P ∧ ~Q) as indirect proof frameworks
- **Comes back in:** [Sets, operations, and power sets](../../discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md) — Mirroring logical OR, AND, and NOT laws directly in set union, intersection, and complement proofs
