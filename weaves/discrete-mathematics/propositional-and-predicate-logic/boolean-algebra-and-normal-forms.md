---
id: 22fc73ae-8c52-5544-97df-8c875832e56f
slug: boolean-algebra-and-normal-forms
title: Boolean algebra and normal forms
summary: 'Picture a bank of binary toggle switches where each wire carries 0 (off) or 1 (on) and circuits
  combine switches with three basic rules: sum (+ for OR), product (· for AND), and complement (~x for
  NOT).'
extractiveSummary: 'Picture a bank of binary toggle switches where each wire carries 0 (off) or 1 (on)
  and circuits combine switches with three basic rules: sum (+ for OR), product (· for AND), and complement
  (~x for NOT).'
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
  - discrete-mathematics/propositional-and-predicate-logic/rules-of-inference-and-deduction
  - discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables
  - computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Boolean algebra and normal forms

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Logic and Boolean algebra on [Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a bank of binary toggle switches where each wire carries 0 (off) or 1 (on) and circuits combine switches with three basic rules: sum (+ for OR), product (· for AND), and complement (~x for NOT). **Boolean algebra** formalizes these operations on {0, 1}. Each switch or its negation (such as x or ~x) is called a literal: **Disjunctive Normal Form (DNF)** joins products of literals with OR (like x · ~y + y), and **Conjunctive Normal Form (CNF)** joins sums of literals with AND. When every product lists all input variables to match one 1-row (a minterm), OR-ing them yields canonical DNF; when every sum lists all variables to block one 0-row (a maxterm), AND-ing them yields canonical CNF. Every Boolean function with at least one input variable (positive arity) can be implemented using **NAND**, defined by x NAND y = ~(x · y), or **NOR**, defined by x NOR y = ~(x + y), alone.

## Core Rule

Build canonical DNF by OR-ing one minterm per row where f = 1 (empty OR is 0 for the all-zero function) and canonical CNF by AND-ing one maxterm per row where f = 0 (empty AND is 1 for the all-one function); for zero input variables, the single row has empty product 1 as its minterm and empty sum 0 as its maxterm. For all positive-arity Boolean functions (with constants obtained from any input via x + ~x = 1 and x · ~x = 0), NAND alone expresses NOT, AND, and OR, and NOR alone expresses all three, making {NAND} and {NOR} each functionally complete.

## Key Steps

1. Write out the target Boolean function's truth table over all 2^{n} bit inputs.
2. To form each DNF minterm on a 1-row, write x when the variable's bit is 1 and ~x when its bit is 0, then multiply (AND) all n literals so the product equals 1 only on that row.
3. To form each CNF maxterm on a 0-row, reverse the sign rule: write x when its bit is 0 and ~x when its bit is 1, then sum (OR) all n literals so the sum equals 0 only on that row.
4. Write products either with a dot or by juxtaposition (complement binds tighter than product, so ~xy means (~x) · y), then simplify redundant literals using x + ~x = 1, x · ~x = 0, x + xy = x (absorption), and x + ~xy = x + y.
5. Replace NOT, AND, and OR gates with equivalent NAND or NOR constructions whenever building from a single universal gate.

## Watch Out

Treating Boolean algebra like ordinary number algebra by dropping the Boolean distributive law x + yz = (x + y)(x + z) or forgetting absorption x + xy = x, leaving circuits with redundant gates.

## Diagrams

![OR built from three NAND gates](./assets/diagrams/boolean-algebra-and-normal-forms-picture-1.svg)

## Connections

- **Interactive lesson:** [Boolean algebra and normal forms on Quarry School](https://quarry.school/courses/discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms.md)
- **Previous in unit:** [Rules of inference and deduction](./rules-of-inference-and-deduction.md)
- **Builds on:** [Propositional logic and truth tables](../../discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md) — Translating propositional connectives and truth tables into Boolean algebra and canonical normal forms
- **Builds on:** [Build other gates from NAND](../../computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand.md) — Constructing NOT, AND, and OR logic gates from NAND alone to establish functional completeness
