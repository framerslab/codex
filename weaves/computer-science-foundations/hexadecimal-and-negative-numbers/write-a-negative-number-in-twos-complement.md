---
id: 3f7803ac-9baa-5ee2-96cd-f9534381cd84
slug: write-a-negative-number-in-twos-complement
title: Write a negative number in two's complement
summary: A car's mileage counter that runs backward past 0000 shows 9999, and two's complement uses the
  same idea in binary.
extractiveSummary: A car's mileage counter that runs backward past 0000 shows 9999, and two's complement
  uses the same idea in binary.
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
  - computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value
  - computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Write a negative number in two's complement

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Hexadecimal and negative numbers on [Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A car's mileage counter that runs backward past 0000 shows 9999, and two's complement uses the same idea in binary.

## Core Rule

To write a negative number in two's complement, write its size in binary with all the bits, invert every bit, and add 1, dropping any carry; a number that is not negative is written in binary with a 0 in front.

## Key Steps

1. Write the size of the number in binary, using all the bits, with 0s on the left.
2. Invert every bit: each 0 becomes 1 and each 1 becomes 0.
3. Add 1, dropping any carry out of the leftmost place.

## Watch Out

Inverting alone is not enough: inverting 0110 gives 1001, and 1 must still be added to make 1010 for -6.

Writing a 1 in front of the size, as 1110 for -6, does not give two's complement: worked out by inverting and adding 1, -6 is 1010, and 1110 is -2.

## Connections

- **Interactive lesson:** [Write a negative number in two's complement on Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement.md)
- **Previous in unit:** [Read a hex number's value](./read-a-hex-numbers-value.md)
- **Next in unit:** [Read and add two's-complement numbers](./read-and-add-twos-complement-numbers.md)
- **Builds on:** [Add two numbers with full adders](../../computer-science-foundations/logic-gates-and-an-adder/add-two-numbers-with-full-adders.md) — Adding binary numbers with carries, including the carry out of the leftmost place
- **Comes back in:** [Read and add two's-complement numbers](../../computer-science-foundations/hexadecimal-and-negative-numbers/read-and-add-twos-complement-numbers.md) — Negative numbers written in two's complement
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
