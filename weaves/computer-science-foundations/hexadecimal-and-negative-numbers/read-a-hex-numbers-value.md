---
id: 6666b2bc-2b9e-53a1-a0fc-ff5a9df9a22f
slug: read-a-hex-numbers-value
title: Read a hex number's value
summary: In decimal the places are worth 1, 10 and 100; in hex they are worth 1, 16 and 256.
extractiveSummary: In decimal the places are worth 1, 10 and 100; in hex they are worth 1, 16 and 256.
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
  - computer-science-foundations/hexadecimal-and-negative-numbers/write-four-bits-as-one-hex-digit
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - computer-science-foundations/hexadecimal-and-negative-numbers/write-a-negative-number-in-twos-complement
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Read a hex number's value

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Hexadecimal and negative numbers on [Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In decimal the places are worth 1, 10 and 100; in hex they are worth 1, 16 and 256.

## Core Rule

The value of a hex number is the sum of each digit's value times its place value, the places being worth 1, 16, 256 and so on from the right.

## Key Steps

1. Write the place values under the digits from the right: 1, 16, 256 and so on.
2. Turn each digit into its value, 0 to 15.
3. Multiply each value by its place value.
4. Add the results.

## Watch Out

Hex 10 is not ten: it is one 16 and no 1s, so 16.

A letter digit is worth its own value times its place, not its place in the alphabet: the E in 1EB is worth 14 times 16, not 5.

## Connections

- **Interactive lesson:** [Read a hex number's value on Quarry School](https://quarry.school/courses/computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/hexadecimal-and-negative-numbers/read-a-hex-numbers-value.md)
- **Previous in unit:** [Write four bits as one hex digit](./write-four-bits-as-one-hex-digit.md)
- **Next in unit:** [Write a negative number in two's complement](./write-a-negative-number-in-twos-complement.md)
- **Builds on:** [Write four bits as one hex digit](../../computer-science-foundations/hexadecimal-and-negative-numbers/write-four-bits-as-one-hex-digit.md) — Hex digits worth 0 to 15
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
