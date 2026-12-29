---
id: 9439ccfc-876b-5c9b-8ed3-8006f0ed4462
slug: interleave-two-ready-tasks
title: Interleave two ready tasks
summary: A chess player plays two boards at once, making a move on one and then on the other; each board
  keeps its own game where it was left.
extractiveSummary: A chess player plays two boards at once, making a move on one and then on the other;
  each board keeps its own game where it was left.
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
  - computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump
  - computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files
  - computer-science-foundations/operating-systems/say-what-an-operating-system-does
  - computer-science-foundations/operating-systems/follow-a-process-through-its-states
  - computer-science-foundations/operating-systems/schedule-processes-round-robin
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Interleave two ready tasks

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Instructions and running programs on [Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A chess player plays two boards at once, making a move on one and then on the other; each board keeps its own game where it was left.

## Core Rule

To interleave two tasks on one processor, run one for its turn, save its PC and registers, load the other's saved PC and registers, and continue it. In this unit's runs the tasks use different cells, so each ends with the results it would have had alone.

## Key Steps

1. Give each task a saved state: its starting PC, and A 0.
2. Load task X's state and run its turn; X goes first.
3. Save its PC and A, then load the other task's saved PC and A, unless that task has already run its HALT.
4. Repeat: run the loaded task's turn, save its PC and A, and load the other task's saved PC and A if that task has not yet run its HALT, until both tasks have run their HALT.

## Watch Out

Saving the PC but not A loses the sum X has worked out and still needs for STORE 12: X would resume with Y's 10 in A and store 10 into cell 12.

Restoring the wrong saved state sends a task down the other's instructions: if Y's second turn began from the state X saved after its first turn, PC 2, in place of Y's own PC 6, Y would run X's STORE 12 instead of its own STORE 13. Each task resumes from its own saved PC and A.

## Diagrams

![A table of four turns. In turn 1 task X runs and is saved with PC 2 and A 4. In turn 2 task Y runs and is saved with PC 6 and A 10. In turn 3 task X is restored, halts and is saved with PC 4 and A 4. In turn 4 task Y is restored, halts and is saved with PC 8 and A 10. The third turn is marked.](./assets/diagrams/interleave-two-ready-tasks-picture-1.svg)

## Connections

- **Interactive lesson:** [Interleave two ready tasks on Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks.md)
- **Previous in unit:** [Step through a conditional jump](./step-through-a-conditional-jump.md)
- **Next in unit:** [Distinguish working memory and persistent files](./distinguish-working-memory-and-persistent-files.md)
- **Builds on:** [Trace registers and a memory address](../../computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md) — The PC and A as the registers that hold a running program's state
- **Comes back in:** [Say what an operating system does](../../computer-science-foundations/operating-systems/say-what-an-operating-system-does.md) — Several tasks sharing one processor by taking turns
- **Comes back in:** [Follow a process through its states](../../computer-science-foundations/operating-systems/follow-a-process-through-its-states.md) — One processor running one task at a time while others wait
- **Comes back in:** [Schedule processes round robin](../../computer-science-foundations/operating-systems/schedule-processes-round-robin.md) — A context switch between tasks
