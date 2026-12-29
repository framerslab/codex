---
id: a69b43c2-a7ea-527d-8544-ba8ccdc4df79
slug: follow-a-process-through-its-states
title: Follow a process through its states
summary: A recipe in a book is not a meal; cooking it is, and the same recipe can be cooked twice at once
  in two kitchens.
extractiveSummary: A recipe in a book is not a meal; cooking it is, and the same recipe can be cooked
  twice at once in two kitchens.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - operating-systems
tags:
- computer-science-foundations
- computing
- distilled-summary
- operating-systems
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks
  - computer-science-foundations/operating-systems/say-what-an-operating-system-does
  - computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/operating-systems/schedule-processes-round-robin
  - computer-science-foundations/operating-systems/give-each-process-its-own-memory
  - discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Follow a process through its states

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Operating systems on [Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/follow-a-process-through-its-states/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/follow-a-process-through-its-states.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A recipe in a book is not a meal; cooking it is, and the same recipe can be cooked twice at once in two kitchens.

## Core Rule

A process is new when created, ready while it waits for the processor, running while it executes, blocked while it waits for an outside event, and terminated when it finishes; at most one process runs on each processor.

## Key Steps

1. Start the process in new, then move it to ready.
2. Move it to running when the processor is given to it.
3. Move it to blocked if it must wait for input or a device, and back to ready when the wait is over.
4. Move it to terminated when it finishes.

## Watch Out

A blocked process does not go straight back to running when its input comes: it becomes ready and waits for the processor like the others.

A program and a process are not the same thing: one program opened twice can be two processes, each with its own memory and state.

## Diagrams

![A table of four process states. A ready process waits to run on a processor. A running process runs on the processor now. A blocked process waits for an event, such as input. A terminated process has finished. The second row, running, is marked.](./assets/diagrams/follow-a-process-through-its-states-picture-1.svg)

## Connections

- **Interactive lesson:** [Follow a process through its states on Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/follow-a-process-through-its-states/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/follow-a-process-through-its-states.md)
- **Previous in unit:** [Say what an operating system does](./say-what-an-operating-system-does.md)
- **Next in unit:** [Schedule processes round robin](./schedule-processes-round-robin.md)
- **Builds on:** [Interleave two ready tasks](../../computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks.md) — One processor running one task at a time while others wait
- **Builds on:** [Say what an operating system does](../../computer-science-foundations/operating-systems/say-what-an-operating-system-does.md) — The operating system giving out processor time
- **Builds on:** [Trace registers and a memory address](../../computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md) — Instructions held in memory and carried out one after another
- **Comes back in:** [Schedule processes round robin](../../computer-science-foundations/operating-systems/schedule-processes-round-robin.md) — A running process that blocks or finishes
- **Comes back in:** [Give each process its own memory](../../computer-science-foundations/operating-systems/give-each-process-its-own-memory.md) — A process as a program being run, each with its own memory and state
- **Comes back in:** [Finite automata and regular languages](../../discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages.md) — Formalizing finite state-transition models as deterministic and nondeterministic finite automata
