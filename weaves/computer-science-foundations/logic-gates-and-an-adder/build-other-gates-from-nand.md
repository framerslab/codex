---
id: fb39ba5d-f997-590e-9564-747694ac0bdb
slug: build-other-gates-from-nand
title: Build other gates from NAND
summary: A box of identical bricks can build a wall, a step or an arch.
extractiveSummary: A box of identical bricks can build a wall, a step or an arch.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - logic-gates-and-an-adder
tags:
- computer-science-foundations
- computing
- distilled-summary
- logic-gates-and-an-adder
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder
  - discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Build other gates from NAND

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Logic gates and an adder on [Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A box of identical bricks can build a wall, a step or an arch.

## Core Rule

NOT A = A NAND A, and A AND B = N NAND N, where N = A NAND B.

## Key Steps

1. For NOT, wire the input to both inputs of one NAND gate.
2. For AND, send A and B into a NAND gate and call its output N.
3. Send N into both inputs of a second NAND gate; its output is A AND B.
4. Check the result row by row against the truth table of the gate it should make.

## Watch Out

Joining the inputs of an AND gate does not make NOT: A AND A is A again. The inverting comes from the NOT inside NAND.

NAND is not a NOT on each input: (NOT A) AND (NOT B) outputs 1 only for 00, while A NAND B outputs 1 for 00, 01 and 10.

## Diagrams

![A table of the input A, the output of a NAND gate with A on both inputs, and NOT A. For A = 0, both give 1. For A = 1, both give 0. The second row is marked.](./assets/diagrams/build-other-gates-from-nand-picture-1.svg)

## Connections

- **Interactive lesson:** [Build other gates from NAND on Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand.md)
- **Previous in unit:** [Trace a circuit of two gates](./trace-a-circuit-of-two-gates.md)
- **Next in unit:** [Add two bits with a half adder](./add-two-bits-with-a-half-adder.md)
- **Builds on:** [Trace a circuit of two gates](../../computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates.md) — NAND as an AND gate followed by a NOT gate, and its truth table
- **Comes back in:** [Boolean algebra and normal forms](../../discrete-mathematics/propositional-and-predicate-logic/boolean-algebra-and-normal-forms.md) — Constructing NOT, AND, and OR logic gates from NAND alone to establish functional completeness
