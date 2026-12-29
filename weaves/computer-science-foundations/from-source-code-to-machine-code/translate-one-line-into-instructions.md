---
id: 7cc55c9b-e0ee-56a5-a71d-3cb9f119dace
slug: translate-one-line-into-instructions
title: Translate one line into instructions
summary: 'A recipe that asks for a sauce leaves a new cook needing each step: melt, stir, pour.'
extractiveSummary: 'A recipe that asks for a sauce leaves a new cook needing each step: melt, stir, pour.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - from-source-code-to-machine-code
tags:
- computer-science-foundations
- computing
- distilled-summary
- from-source-code-to-machine-code
- quarry-school
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs
  - computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time
  - computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Translate one line into instructions

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → From source code to machine code on [Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A recipe that asks for a sauce leaves a new cook needing each step: melt, stir, pour.

## Core Rule

In this unit's line language, `x = y + z` becomes LOAD y, ADD z, STORE x, `x = y - z` becomes LOAD y, SUB z, STORE x, and `x = y` becomes LOAD y, STORE x, each name replaced by its cell from the name table. A program ends with HALT.

## Key Steps

1. Look up each name of the line in the name table and write its cell number.
2. Write LOAD with the cell of the first name on the right of `=`.
3. For `+` write ADD, for `-` write SUB, with the cell of the second name.
4. Write STORE with the cell of the name on the left of `=`.

## Watch Out

The cell numbers come from the name table, not from the order of the names: in `c = a + b` the instructions name cells 14, 15 and 13, not 1, 2 and 3.

STORE goes to the name on the left of `=`, which is written first but stored last: the line is carried out right side first.

## Diagrams

![A table of the three parts of the line c = a + b and the instruction each becomes. Take a becomes LOAD 14. Add b becomes ADD 15. Put the result in c becomes STORE 13. The second row is marked.](./assets/diagrams/translate-one-line-into-instructions-picture-1.svg)

## Connections

- **Interactive lesson:** [Translate one line into instructions on Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions.md)
- **Next in unit:** [Compile a program before it runs](./compile-a-program-before-it-runs.md)
- **Comes back in:** [Compile a program before it runs](../../computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs.md) — Translating each line into LOAD, ADD or SUB, and STORE
- **Comes back in:** [Interpret a program one line at a time](../../computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time.md) — Looking up each name's cell in the name table
- **Comes back in:** [Translate one line for two machines](../../computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines.md) — Translating a line into instructions with names replaced by cells
