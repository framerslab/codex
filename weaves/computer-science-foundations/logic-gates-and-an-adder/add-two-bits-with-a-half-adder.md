---
id: 8cd23cad-ac00-5fb2-9879-bcd7f7dec488
slug: add-two-bits-with-a-half-adder
title: Add two bits with a half adder
summary: Adding 5 and 7 in columns writes 2 and carries 1 into the next column.
extractiveSummary: Adding 5 and 7 in columns writes 2 and carries 1 into the next column.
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
  - computer-science-foundations/logic-gates-and-an-adder/build-other-gates-from-nand
  - computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Add two bits with a half adder

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Logic gates and an adder on [Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Adding 5 and 7 in columns writes 2 and carries 1 into the next column.

## Core Rule

A half adder's sum is S = A XOR B and its carry is C = A AND B; the two outputs are worth 2C + S, which equals A + B.

## Key Steps

1. Write the two bits A and B.
2. Write S = 1 when exactly one of them is 1, and S = 0 otherwise.
3. Write C = 1 when both are 1, and C = 0 otherwise.
4. Check that 2 × C + S equals A + B.

## Watch Out

An OR gate in place of XOR gives a wrong sum bit for 1 + 1: OR outputs 1, but the sum bit of 10 is 0.

The carry is not part of this place's bit. It goes to the place on the left, as the 1 carried in column addition does.

## Diagrams

![A table of the four input pairs of A and B with the half adder's carry C and sum S. For 0 and 0, C is 0 and S is 0. For 0 and 1, C is 0 and S is 1. For 1 and 0, C is 0 and S is 1. For 1 and 1, C is 1 and S is 0, which reads 10, two. The fourth row is marked.](./assets/diagrams/add-two-bits-with-a-half-adder-picture-1.svg)

## Connections

- **Interactive lesson:** [Add two bits with a half adder on Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder.md)
- **Previous in unit:** [Build other gates from NAND](./build-other-gates-from-nand.md)
- **Next in unit:** [Add two numbers with full adders](./add-two-numbers-with-full-adders.md)
- **Builds on:** [Read a gate's truth table](../../computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md) — The AND gate's truth table
- **Comes back in:** [Add two numbers with full adders](../../computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders.md) — A half adder's sum bit and carry bit
