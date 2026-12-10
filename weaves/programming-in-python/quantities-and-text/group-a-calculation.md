---
id: 0332cf54-b801-5892-a3e4-48595740bac5
slug: group-a-calculation
title: Group a calculation
summary: Four supply kits sit on a table.
extractiveSummary: Four supply kits sit on a table.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - quantities-and-text
tags:
- computing
- distilled-summary
- programming-in-python
- quantities-and-text
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/quantities-and-text/choose-an-arithmetic-operator
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/quantities-and-text/keep-a-remainder
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Group a calculation

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Quantities and text on [Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/group-a-calculation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/group-a-calculation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Four supply kits sit on a table. Each kit needs six clips and three rings. How many pieces do you need for all four kits?

## Core Rule

When parentheses group an addition, do the addition inside them before multiplying by the number outside. In a calculation with addition and multiplication and no grouping parentheses, Python does the multiplication first.

## Key Steps

1. Write `6 + 3` to count the pieces for one kit.
2. Put parentheses around that addition to get `(6 + 3)`.
3. Put `* 4` after the group to count four kits.

## Watch Out

Reading `6 + 3 * 4` strictly from left to right would give 36. Python does `3 * 4` first, which counts 12 rings, then adds six clips once, for 18 pieces. To count six clips in every kit, group the two counts as `(6 + 3) * 4`.

## Connections

- **Interactive lesson:** [Group a calculation on Quarry School](https://quarry.school/courses/programming-in-python/quantities-and-text/group-a-calculation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/quantities-and-text/group-a-calculation.md)
- **Previous in unit:** [Choose an arithmetic operator](./choose-an-arithmetic-operator.md)
- **Next in unit:** [Keep a remainder](./keep-a-remainder.md)
- **Builds on:** [Choose an arithmetic operator](../../programming-in-python/quantities-and-text/choose-an-arithmetic-operator.md) — Adding and multiplying numeric amounts
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — Without parentheses, Python multiplies before it adds
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
