---
id: 2889eb41-d56d-54ae-b326-2d934c9753fb
slug: step-through-a-conditional-jump
title: Step through a conditional jump
summary: 'A board game square says: if you have no tokens left, go to the finish; otherwise take one and
  move on.'
extractiveSummary: 'A board game square says: if you have no tokens left, go to the finish; otherwise
  take one and move on.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - instructions-and-running-programs
tags:
- computer-science-foundations
- computing
- distilled-summary
- instructions-and-running-programs
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address
  - computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Step through a conditional jump

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Instructions and running programs on [Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A board game square says: if you have no tokens left, go to the finish; otherwise take one and move on.

## Core Rule

JUMP n sets the PC to n. JUMPZERO n sets the PC to n when A is 0 and leaves it unchanged otherwise. The countdown is a loop built as a test with JUMPZERO, then the work, then a JUMP back to the test.

## Key Steps

1. Trace as before: fetch at the PC and add 1 to it.
2. At a JUMP, write the new PC in place of the one the fetch gave.
3. At a JUMPZERO, look at A: if it is 0, write the new PC; if not, keep the PC the fetch gave.
4. Stop at HALT, and count how many times each instruction ran.

## Watch Out

JUMPZERO tests A, not a cell. Cell 13 still holds 2 when the program halts, because the program never stores A back; a trace that tests cell 13 instead of A never reaches HALT.

Moving the test after the SUB makes a counter that starts at 0 lose 1 before it is ever tested. Instructions run in the order of their cells, except where a jump writes a new address into the PC.

## Diagrams

![A table of the countdown program. Cell 0 holds LOAD 13, which puts the counter in A. Cell 1 holds JUMPZERO 4, which sends the program to the HALT in cell 4 when A is 0. Cell 2 holds SUB 14, which takes 1 away. Cell 3 holds JUMP 1, which goes back to the test. The table shows cells 0 to 3 only. The JUMPZERO row is marked.](./assets/diagrams/step-through-a-conditional-jump-picture-1.svg)

## Connections

- **Interactive lesson:** [Step through a conditional jump on Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump.md)
- **Previous in unit:** [Trace registers and a memory address](./trace-registers-and-a-memory-address.md)
- **Next in unit:** [Interleave two ready tasks](./interleave-two-ready-tasks.md)
- **Builds on:** [Trace registers and a memory address](../../computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md) — Tracing the fetch cycle and moving the PC on at each fetch
- **Builds on:** [Explain when a repetition ends](../../computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends.md) — A loop that repeats its steps until a stopping test is met
