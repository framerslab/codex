---
id: de5bdb12-2aeb-5f93-a262-503397ea49cb
slug: read-and-add-twos-complement-numbers
title: Read and add two's-complement numbers
summary: On a clock face, going 9 hours forward from 6 lands on 3, and two's-complement sums wrap around
  in the same way.
extractiveSummary: On a clock face, going 9 hours forward from 6 lands on 3, and two's-complement sums
  wrap around in the same way.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - hexadecimal-and-negative-numbers
tags:
- computer-science-foundations
- computing
- distilled-summary
- hexadecimal-and-negative-numbers
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement
  - computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Read and add two's-complement numbers

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Hexadecimal and negative numbers on [Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

On a clock face, going 9 hours forward from 6 lands on 3, and two's-complement sums wrap around in the same way.

## Core Rule

In two's complement the leftmost bit is worth minus its usual place value, so -8 in 4 bits and -128 in 8 bits; add as for ordinary binary numbers and drop any carry out of the leftmost place, and a result outside the range is an overflow.

## Key Steps

1. To read, add up the place values of the 1 bits, counting the leftmost as negative.
2. To add, write the two numbers in the same number of bits and add them column by column with carries, as a chain of full adders does.
3. Drop any carry out of the leftmost place.
4. If the true sum of the two numbers is outside the range of the bits, the result has overflowed and reads as a wrong value.

## Watch Out

The dropped carry is not an error: 6 + -3 produces a fifth bit, and dropping it gives the right answer, 3.

A sum can be wrong without any carry being dropped: in 4 bits, 0111 + 0001 is 1000, which reads as -8, not 8, because 8 is outside the range -8 to 7.

## Diagrams

![A table of four 4-bit two's-complement numbers, what the leftmost bit is worth and the value. 0111 has a leftmost 0 and is 7. 1000 has a leftmost bit worth -8 and is -8. 1101 is -8 + 4 + 1, which is -3. 1111 is -8 + 4 + 2 + 1, which is -1. The third row is marked.](./assets/diagrams/read-and-add-twos-complement-numbers-picture-1.svg)

## Connections

- **Interactive lesson:** [Read and add two's-complement numbers on Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers.md)
- **Previous in unit:** [Write a negative number in two's complement](./write-a-negative-number-in-twos-complement.md)
- **Builds on:** [Write a negative number in two's complement](../../computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement.md) — Negative numbers written in two's complement
- **Builds on:** [Add two numbers with full adders](../../computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders.md) — Adding binary numbers column by column with carries
