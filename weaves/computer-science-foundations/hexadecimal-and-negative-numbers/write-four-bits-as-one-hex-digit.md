---
id: 0189b834-e76d-5cb5-b2aa-0a5f2693c0d5
slug: write-four-bits-as-one-hex-digit
title: Write four bits as one hex digit
summary: A long phone number is easier to copy in groups, and binary is easier to copy in groups of four.
extractiveSummary: A long phone number is easier to copy in groups, and binary is easier to copy in groups
  of four.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Write four bits as one hex digit

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Hexadecimal and negative numbers on [Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/write-four-bits-as-one-hex-digit/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/write-four-bits-as-one-hex-digit.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A long phone number is easier to copy in groups, and binary is easier to copy in groups of four.

## Core Rule

To write binary in hex, split the bits into groups of four from the right, adding 0s on the left of the last group if needed, and write each group's value as one digit, 0 to 9 or A to F.

## Key Steps

1. Split the bits into groups of four, starting from the right.
2. If the leftmost group has fewer than four bits, add 0s on its left.
3. Work out each group's value, 0 to 15, from its place values 8, 4, 2 and 1.
4. Write each value as one digit: 0 to 9 as they are, and 10 to 15 as A to F.

## Watch Out

Group from the right, not from the left: 101111 is 10 1111, which becomes 0010 1111 and so 2F, while grouping from the left would give 1011 11 and a wrong answer.

A and a are the same hex digit: hex is usually written in either upper or lower case, and the case does not change the digit.

## Diagrams

![A table of four groups of four bits with their values and hex digits. 1001 is 9, written 9. 1010 is 10, written A. 1110 is 14, written E. 1111 is 15, written F. The second row, the first letter digit, is marked.](./assets/diagrams/write-four-bits-as-one-hex-digit-picture-1.svg)

## Connections

- **Interactive lesson:** [Write four bits as one hex digit on Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/write-four-bits-as-one-hex-digit/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/write-four-bits-as-one-hex-digit.md)
- **Next in unit:** [Read a hex number's value](./read-a-hex-numbers-value.md)
- **Comes back in:** [Read a hex number's value](../../computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value.md) — Hex digits worth 0 to 15
