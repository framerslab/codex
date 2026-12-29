---
id: 503a11da-8d0d-5e71-bac5-e716151948fd
slug: compile-a-program-before-it-runs
title: Compile a program before it runs
summary: A translator turns a whole book into another language before anyone reads the copy.
extractiveSummary: A translator turns a whole book into another language before anyone reads the copy.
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
  - computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time
  - computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Compile a program before it runs

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → From source code to machine code on [Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A translator turns a whole book into another language before anyone reads the copy.

## Core Rule

This unit's compiler translates the whole line program into Pocket computer machine code before it runs: the compiled lines fill cells from 0 in order, and HALT follows the last line. The machine code then runs on the data and can run again without being translated again.

## Key Steps

1. Translate each line in order with the rule of the previous lesson.
2. Write the instructions into cells 0, 1, 2 and on, line after line, and add HALT after the last line.
3. Run the cells on the Pocket computer from cell 0, with the starting numbers in the data cells.
4. To run on new numbers, change only the data cells and run the same instructions again.

## Watch Out

Running the compiled program again does not compile it again: the seven instructions stay in cells 0 to 6, and only the data cells change.

The compiler does not run the program: it only writes the instructions. Nothing in c or d changes until the Pocket computer runs them.

## Diagrams

![A table of a two-line program and its compiled instructions. The line c = a + b becomes LOAD, ADD and STORE in cells 0 to 2. The line d = c + c becomes LOAD, ADD and STORE in cells 3 to 5. The end of the program becomes HALT in cell 6. The second row is marked.](./assets/diagrams/compile-a-program-before-it-runs-picture-1.svg)

## Connections

- **Interactive lesson:** [Compile a program before it runs on Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs.md)
- **Previous in unit:** [Translate one line into instructions](./translate-one-line-into-instructions.md)
- **Next in unit:** [Interpret a program one line at a time](./interpret-a-program-one-line-at-a-time.md)
- **Builds on:** [Translate one line into instructions](../../computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions.md) — Translating each line into LOAD, ADD or SUB, and STORE
- **Comes back in:** [Compare compiled and interpreted programs](../../computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs.md) — What the compiler leaves in memory after one translation
