---
id: 850c457d-cf7e-5a29-b00e-c576ae2d5499
slug: interpret-a-program-one-line-at-a-time
title: Interpret a program one line at a time
summary: An interpreter at a meeting turns each sentence into the other language as soon as it is spoken.
extractiveSummary: An interpreter at a meeting turns each sentence into the other language as soon as
  it is spoken.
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
  prerequisites: &id001
  - computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs
  - computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Interpret a program one line at a time

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → From source code to machine code on [Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An interpreter at a meeting turns each sentence into the other language as soon as it is spoken.

## Core Rule

This unit's interpreter reads one line, works out what it does and does it, then reads the next line, as in the Field Guide's account. A line whose name has no cell stops it at that line, after the lines before it have run.

## Key Steps

1. Start at the first line.
2. Look up its names in the name table; if one has no cell, stop at this line.
3. Carry out the line on the cells: work out the right side and put the result in the name on the left.
4. Go to the next line and repeat until there is no line left.

## Watch Out

This unit's interpreter does not check the whole program first: the missing name in the last line is found only when the run reaches that line, after the earlier lines have changed the cells.

The unit's interpreter keeps no machine code: run the program again, and it works out each line again.

## Diagrams

![A table of three lines run by the unit's interpreter with a = 5 and b = 3. c = a + b is done and leaves c = 8. d = c + c is done and leaves d = 16. c = d + f stops the run, because f has no cell in the name table. The third row is marked.](./assets/diagrams/interpret-a-program-one-line-at-a-time-picture-1.svg)

## Connections

- **Interactive lesson:** [Interpret a program one line at a time on Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time.md)
- **Previous in unit:** [Compile a program before it runs](./compile-a-program-before-it-runs.md)
- **Next in unit:** [Compare compiled and interpreted programs](./compare-compiled-and-interpreted-programs.md)
- **Builds on:** [Translate one line into instructions](../../computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions.md) — Looking up each name's cell in the name table
- **Comes back in:** [Compare compiled and interpreted programs](../../computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs.md) — An interpreter that keeps no machine code between runs
