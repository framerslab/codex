---
id: 80bb84dc-4a1f-506a-af80-fed3dc2685fa
slug: rules-of-inference-and-deduction
title: Rules of inference and deduction
summary: A careful legal or engineering argument links accepted facts to a conclusion through steps that
  preserve truth.
extractiveSummary: A careful legal or engineering argument links accepted facts to a conclusion through
  steps that preserve truth.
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
  - discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso:
  - discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Rules of inference and deduction

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Logic and Boolean algebra on [Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A careful legal or engineering argument links accepted facts to a conclusion through steps that preserve truth. A **rule of inference** is a formal pattern for deriving a conclusion from premises; a sound rule guarantees that whenever its premises are true, its conclusion is true. A propositional argument is **valid** when no truth assignment makes all premises True while the conclusion is False, and a quantified argument on closed sentences (formulas where every variable is bound by a quantifier) is valid when every interpretation (choice of domain together with predicate meanings) making all premises True also makes the conclusion True. Core rules such as **modus ponens**, **modus tollens**, **disjunctive syllogism**, and **resolution** chain premises into formal deductions.

## Core Rule

A propositional argument with premises P₁, ..., Pₙ and conclusion C is valid if and only if (P₁ ∧ ... ∧ Pₙ) → C is a tautology. To disprove a quantified argument such as '∃x P(x), therefore ∀x P(x)', choose a concrete domain and predicate meaning making every premise True and C False (for instance, domain {1, 2} with P(x): 'x is even' makes ∃x P(x) True at 2 while ∀x P(x) fails at 1). To prove an argument valid, chain verified inference rules (including the core patterns in the reference table below alongside standard rules such as conjunction introduction and simplification) and logical equivalences from the premises to C.

## Key Steps

1. Translate each English premise and the target conclusion into symbolic statements.
2. List the given premises as numbered lines in a two-column derivation (Statement | Justification).
3. Apply rules of inference or logical equivalences to derive intermediate facts that move closer to the conclusion.
4. For quantified premises, apply Universal Instantiation to specialize ∀x P(x) to a domain element c, or open a subderivation via Existential Instantiation assuming P(c) for a fresh witness name c from ∃x P(x); use c only inside that subderivation, derive a formula without c, and discharge the temporary assumption P(c) when carrying that conclusion out.
5. Verify that no step commits a fallacy such as affirming the consequent or denying the antecedent.

## Watch Out

Confusing modus tollens (~q and p → q ⇒ ~p) with the invalid fallacy of denying the antecedent (~p and p → q ⇒ ~q). A false hypothesis tells you nothing about q.

## Diagrams

![Formal deduction chain](./assets/diagrams/rules-of-inference-and-deduction-picture-1.svg)

## Connections

- **Interactive lesson:** [Rules of inference and deduction on Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction.md)
- **Previous in unit:** [Predicate logic and quantifiers](./predicate-logic-and-quantifiers.md)
- **Next in unit:** [Boolean algebra and normal forms](./boolean-algebra-and-normal-forms.md)
- **Builds on:** [Propositional logic and truth tables](../../discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md) — Grounding modus ponens and modus tollens on the single falsifying row of implication
- **Builds on:** [Predicate logic and quantifiers](../../discrete-mathematics/propositional-and-predicate-logic/predicate-logic-and-quantifiers.md) — Instantiating universal premises for concrete domain elements inside formal deductions
