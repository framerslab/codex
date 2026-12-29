---
id: 073cf62e-2b3e-51f8-bce3-d1173c43a2d1
slug: trace-registers-and-a-memory-address
title: Trace registers and a memory address
summary: A cook keeps a finger on the current line of a recipe and one small bowl for whatever is being
  mixed.
extractiveSummary: A cook keeps a finger on the current line of a recipe and one small bowl for whatever
  is being mixed.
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
  - computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump
  - computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks
  - computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files
  - computer-science-foundations/operating-systems/follow-a-process-through-its-states
  - computer-science-foundations/operating-systems/give-each-process-its-own-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Trace registers and a memory address

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Instructions and running programs on [Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A cook keeps a finger on the current line of a recipe and one small bowl for whatever is being mixed.

## Core Rule

Each cycle of the Pocket computer fetches the instruction in the cell the PC names, adds 1 to the PC, decodes the instruction and executes it, until HALT. LOAD, ADD and SUB write a new value into A; STORE writes a cell and leaves A as it was.

## Key Steps

1. Write the starting state: PC 0, A 0, and every cell the program reads or writes; here cell 13 holds 0 at the start.
2. Fetch the instruction in the cell the PC names, and add 1 to the PC.
3. Decode it and carry it out, writing down A and any cell that changes.
4. Repeat until a HALT has been fetched and carried out.

## Watch Out

In this program, which has no jump, forgetting to add 1 to the PC makes a trace fetch LOAD 14 again and again.

LOAD 14 copies the number in cell 14; it does not put the number 14 into A. An address names a place, and the place holds the value.

## Diagrams

![A table of the first four cells of the Pocket computer's memory, with their bits. Cell 0 holds LOAD 14, cell 1 holds ADD 15, cell 2 holds STORE 13 and cell 3 holds HALT. Elsewhere, cell 13 holds 0, cell 14 holds the number 5 and cell 15 holds 3. The STORE row is marked.](./assets/diagrams/trace-registers-and-a-memory-address-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace registers and a memory address on Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md)
- **Previous in unit:** [Decode an invented instruction](./decode-an-invented-instruction.md)
- **Next in unit:** [Step through a conditional jump](./step-through-a-conditional-jump.md)
- **Builds on:** [Decode an invented instruction](../../computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction.md) — Identifying each fetched instruction's operation and, unless it is HALT, reading its address from the last four bits
- **Comes back in:** [Step through a conditional jump](../../computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump.md) — Tracing the fetch cycle and moving the PC on at each fetch
- **Comes back in:** [Interleave two ready tasks](../../computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks.md) — The PC and A as the registers that hold a running program's state
- **Comes back in:** [Distinguish working memory and persistent files](../../computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files.md) — The processor fetching its instructions from memory and executing them
- **Comes back in:** [Follow a process through its states](../../computer-science-foundations/operating-systems/follow-a-process-through-its-states.md) — Instructions held in memory and carried out one after another
- **Comes back in:** [Give each process its own memory](../../computer-science-foundations/operating-systems/give-each-process-its-own-memory.md) — Memory addresses that name cells of memory
