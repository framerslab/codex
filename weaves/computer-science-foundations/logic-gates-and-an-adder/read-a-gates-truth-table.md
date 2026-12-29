---
id: 18e14f97-f6e8-520d-b060-bee85d7f3e0a
slug: read-a-gates-truth-table
title: Read a gate's truth table
summary: A light that turns on only when two switches are both up behaves like a rule about true and false.
extractiveSummary: A light that turns on only when two switches are both up behaves like a rule about
  true and false.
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
  - computer-science-foundations/reason-with-true-and-false/fill-an-and-table
  - computer-science-foundations/reason-with-true-and-false/fill-an-or-table
  - computer-science-foundations/reason-with-true-and-false/negate-a-condition
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates
  - computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder
  - computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Read a gate's truth table

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Logic gates and an adder on [Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A light that turns on only when two switches are both up behaves like a rule about true and false.

## Core Rule

AND outputs 1 only when both inputs are 1; OR outputs 1 when at least one input is 1; NOT outputs 1 when its input is 0 and 0 when its input is 1.

## Key Steps

1. For AND and OR, write the input pairs in order: 00, 01, 10 and 11.
2. For AND, write 1 only in the row where both inputs are 1, and 0 in the others.
3. For OR, write 0 only in the row where both inputs are 0, and 1 in the others.
4. For NOT, which has one input, write the inputs 0 and 1, and then 1 for 0 and 0 for 1.

## Watch Out

An OR gate given 1 and 1 outputs 1. It is the inclusive OR, true when at least one input is true. XOR, a different gate that the fourth lesson uses, outputs 0 for two 1s where OR outputs 1.

A gate does not count its inputs: 1 and 1 into an OR gate give 1, not 2. A circuit that adds bits joins several gates, as the half adder and the full adder of the last two lessons do.

## Diagrams

![A table of the four input pairs of two bits A and B with the output of an AND gate. For 0 and 0, the output is 0. For 0 and 1, it is 0. For 1 and 0, it is 0. For 1 and 1, it is 1. The fourth row is marked.](./assets/diagrams/read-a-gates-truth-table-picture-1.svg)

## Connections

- **Interactive lesson:** [Read a gate's truth table on Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md)
- **Next in unit:** [Trace a circuit of two gates](./trace-a-circuit-of-two-gates.md)
- **Builds on:** [Fill an AND table](../../computer-science-foundations/reason-with-true-and-false/fill-an-and-table.md) — AND of two true-or-false values, true only when both are true
- **Builds on:** [Fill an OR table](../../computer-science-foundations/reason-with-true-and-false/fill-an-or-table.md) — Inclusive OR, true when at least one value is true
- **Builds on:** [Negate a condition](../../computer-science-foundations/reason-with-true-and-false/negate-a-condition.md) — NOT turning true into false and false into true
- **Comes back in:** [Trace a circuit of two gates](../../computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates.md) — The truth tables of the AND and NOT gates
- **Comes back in:** [Add two bits with a half adder](../../computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder.md) — The AND gate's truth table
- **Comes back in:** [Hold a bit with a latch](../../computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch.md) — The OR and NOT gates and their truth tables
