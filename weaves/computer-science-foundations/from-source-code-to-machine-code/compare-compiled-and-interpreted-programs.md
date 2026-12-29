---
id: 4eecb72b-b6b3-5fd9-8aa3-d9366c9a76cd
slug: compare-compiled-and-interpreted-programs
title: Compare compiled and interpreted programs
summary: A printed timetable is made once and kept; a guide beside you works out each step again on every
  trip.
extractiveSummary: A printed timetable is made once and kept; a guide beside you works out each step again
  on every trip.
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
  - computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Compare compiled and interpreted programs

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → From source code to machine code on [Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A printed timetable is made once and kept; a guide beside you works out each step again on every trip.

## Core Rule

In this unit, the compiler translates once and leaves machine code that runs again with no compiler present, while the interpreter works each line out on every run and keeps no machine code. Most modern languages mix the two, for example Java compiled to bytecode that an interpreter runs.

## Key Steps

1. Run the program once each way on the same numbers.
2. After each run, list what is left: both leave their results in c and d, and the compiled run also leaves its instructions in cells 0 to 6.
3. To run again on new numbers, note what each way needs: the Pocket computer alone, or the interpreter and the lines.

## Watch Out

Both ways give the same results for this program: the difference is when the lines are worked out and what is kept, not what the program computes.

A language is not always either compiled or interpreted: the Field Guide notes that most modern languages mix the two, such as Java with its bytecode.

## Diagrams

![A table comparing the unit's compiler and interpreter on the program c = a + b, d = c + c. After a run, both have left the results in c and d; the compiler has also left 7 instructions, and the interpreter no code. To run again, the compiled program needs only the Pocket computer, while the interpreted one needs the interpreter and the two lines. The compiler works the lines out once; the interpreter works them out on every run. The first row is marked.](./assets/diagrams/compare-compiled-and-interpreted-programs-picture-1.svg)

## Connections

- **Interactive lesson:** [Compare compiled and interpreted programs on Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs.md)
- **Previous in unit:** [Interpret a program one line at a time](./interpret-a-program-one-line-at-a-time.md)
- **Next in unit:** [Translate one line for two machines](./translate-one-line-for-two-machines.md)
- **Builds on:** [Compile a program before it runs](../../computer-science-foundations/from-source-code-to-machine-code/compile-a-program-before-it-runs.md) — What the compiler leaves in memory after one translation
- **Builds on:** [Interpret a program one line at a time](../../computer-science-foundations/from-source-code-to-machine-code/interpret-a-program-one-line-at-a-time.md) — An interpreter that keeps no machine code between runs
