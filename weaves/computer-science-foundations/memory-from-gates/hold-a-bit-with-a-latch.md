---
id: 9fc1c543-8302-5c88-8d67-897f7ad8e63a
slug: hold-a-bit-with-a-latch
title: Hold a bit with a latch
summary: A light switch stays where you left it after your hand moves away, and that is the whole idea
  of memory.
extractiveSummary: A light switch stays where you left it after your hand moves away, and that is the
  whole idea of memory.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - memory-from-gates
tags:
- computer-science-foundations
- computing
- distilled-summary
- memory-from-gates
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table
  - computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Hold a bit with a latch

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Memory from gates on [Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A light switch stays where you left it after your hand moves away, and that is the whole idea of memory.

## Core Rule

In an SR latch, S = 1 with R = 0 sets Q to 1, R = 1 with S = 0 resets Q to 0, S = R = 0 keeps Q as it was, and S = R = 1 is not allowed.

## Key Steps

1. Write the value of Q before the inputs change.
2. If S is 1 and R is 0, Q becomes 1; if R is 1 and S is 0, Q becomes 0.
3. If S and R are both 0, Q keeps the value it had.
4. Never give S and R both 1.

## Watch Out

The same inputs can give different outputs: S = 0 and R = 0 give Q = 1 in the second row of the trace and Q = 0 in the fourth, because the latch remembers what came before. A truth table of the inputs alone cannot describe it; the table needs Q before as well.

A NOR gate is not an OR gate: given 0 and 0 it outputs 1, and given a 1 on either input it outputs 0.

## Diagrams

![A table of the inputs S and R of an SR latch with its output Q after them. S = 1 and R = 0 make Q 1. S = 0 and R = 0 leave Q as it was. S = 0 and R = 1 make Q 0. S = 1 and R = 1 is not allowed. The second row, where the latch holds its bit, is marked.](./assets/diagrams/hold-a-bit-with-a-latch-picture-1.svg)

## Connections

- **Interactive lesson:** [Hold a bit with a latch on Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch.md)
- **Next in unit:** [Store a bit when the clock rises](./store-a-bit-when-the-clock-rises.md)
- **Builds on:** [Read a gate's truth table](../../computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md) — The OR and NOT gates and their truth tables
- **Builds on:** [Trace a circuit of two gates](../../computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates.md) — One gate's output used as another gate's input
- **Comes back in:** [Store a bit when the clock rises](../../computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises.md) — A latch: gates joined so they hold one bit
