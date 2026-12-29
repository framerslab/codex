---
id: f913ba55-6972-5f71-ab66-460b6685da38
slug: add-two-numbers-with-full-adders
title: Add two numbers with full adders
summary: In column addition, each column adds its two digits and anything carried from the column to its
  right.
extractiveSummary: In column addition, each column adds its two digits and anything carried from the column
  to its right.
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
  - computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement
  - computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Add two numbers with full adders

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Logic gates and an adder on [Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In column addition, each column adds its two digits and anything carried from the column to its right.

## Core Rule

A full adder's two outputs count how many of A, B and Cin are 1: Cout is the 2s bit of that count and S its 1s bit, since the sum equals 2 Cout + S. In a ripple-carry adder each Cin is the Cout of the adder before it, and the first Cin is 0.

## Key Steps

1. Line up the two numbers by place, and start at the 1s place with a carry in of 0.
2. Count how many of A, B and the carry in are 1; write S as the 1s bit of the count and Cout as its 2s bit.
3. Move one place left, use that Cout as the new carry in, and count again to write that place's S and Cout; repeat for every place that remains.
4. After the last place, write its Cout as the answer's top bit.

## Watch Out

Dropping the last carry out loses the top of the answer: two places alone show 00 for 11 + 01, but the answer is 100, four.

Carries move left, to the next place up, never right: the 1s place is worked out first because every other place needs the carry from the one before it.

## Diagrams

![A table of two places of the sum 11 plus 01 and the answer. In the 1s place, A is 1, B is 1 and the carry in is 0, so the carry out is 1 and the sum bit is 0. In the 2s place, A is 1, B is 0 and the carry in is 1, so the carry out is 1 and the sum bit is 0. The answer row gives 11 plus 01 as 100, four. The second row is marked.](./assets/diagrams/add-two-numbers-with-full-adders-picture-1.svg)

## Connections

- **Interactive lesson:** [Add two numbers with full adders on Quarry School](https://quarry.school/courses/computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders.md)
- **Previous in unit:** [Add two bits with a half adder](./add-two-bits-with-a-half-adder.md)
- **Builds on:** [Add two bits with a half adder](../../computer-science-foundations/logic-gates-and-an-adder/add-two-bits-with-a-half-adder.md) — A half adder's sum bit and carry bit
- **Comes back in:** [Write a negative number in two's complement](../../computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement.md) — Adding binary numbers with carries, including the carry out of the leftmost place
- **Comes back in:** [Read and add two's-complement numbers](../../computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers.md) — Adding binary numbers column by column with carries
