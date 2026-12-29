---
id: c6256f4a-d2b4-52f9-bbfd-e54d4d944ba7
slug: trace-a-circuit-of-two-gates
title: Trace a circuit of two gates
summary: Like a baton handed from one runner to the next, one gate's output is handed to the next gate.
extractiveSummary: Like a baton handed from one runner to the next, one gate's output is handed to the
  next gate.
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
  - computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table
  - computer-science-foundations/reason-with-true-and-false/check-two-rules
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand
  - computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Trace a circuit of two gates

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Logic gates and an adder on [Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Like a baton handed from one runner to the next, one gate's output is handed to the next gate.

## Core Rule

To trace a circuit, give each gate's output a column and fill the columns in the order the wires run, from the circuit's inputs to its last gate. A gate whose output feeds no other gate gives an output of the circuit; this circuit has one, and the half adder of the fourth lesson has two.

## Key Steps

1. Write the input combinations in order: 00, 01, 10 and 11.
2. Find a gate whose inputs are all inputs of the circuit, and fill its column.
3. Fill a gate's column only once every column it takes as an input is filled.
4. Read the column of each gate that feeds no other gate as an output of the circuit.

## Watch Out

The NOT acts on the AND gate's output, not on each input. NOT (A AND B) differs from (NOT A) AND (NOT B): with A = 1 and B = 0, NOT (A AND B) is NOT 0, which is 1, while (NOT A) AND (NOT B) is 0 AND 1, which is 0.

A gate in the middle of a circuit still follows its own truth table: the NOT gate does not know that its input came from another gate.

## Diagrams

![A table of the four input pairs of A and B with the output of the AND gate and the output of the NOT gate after it. For 0 and 0, AND gives 0 and NOT gives 1. For 0 and 1, AND gives 0 and NOT gives 1. For 1 and 0, AND gives 0 and NOT gives 1. For 1 and 1, AND gives 1 and NOT gives 0. The fourth row is marked.](./assets/diagrams/trace-a-circuit-of-two-gates-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace a circuit of two gates on Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates.md)
- **Previous in unit:** [Read a gate's truth table](./read-a-gates-truth-table.md)
- **Next in unit:** [Build other gates from NAND](./build-other-gates-from-nand.md)
- **Builds on:** [Read a gate's truth table](../../computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md) — The truth tables of the AND and NOT gates
- **Builds on:** [Check two rules against every input pair](../../computer-science-foundations/reason-with-true-and-false/check-two-rules.md) — Using one input pair as a counterexample to show that two rules differ
- **Comes back in:** [Build other gates from NAND](../../computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand.md) — NAND as an AND gate followed by a NOT gate, and its truth table
- **Comes back in:** [Hold a bit with a latch](../../computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch.md) — One gate's output used as another gate's input
