---
id: 086d9167-9241-595b-b7ac-67cd0254e5c1
slug: schedule-processes-round-robin
title: Schedule processes round robin
summary: Children sharing one swing each get a turn of the same length, and anyone who wants more goes
  to the back of the line.
extractiveSummary: Children sharing one swing each get a turn of the same length, and anyone who wants
  more goes to the back of the line.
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
  - computer-science-foundations/operating-systems/follow-a-process-through-its-states
  - computer-science-foundations/operating-systems/say-what-an-operating-system-does
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/operating-systems/give-each-process-its-own-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Schedule processes round robin

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Operating systems on [Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/schedule-processes-round-robin/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/schedule-processes-round-robin.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Children sharing one swing each get a turn of the same length, and anyone who wants more goes to the back of the line.

## Core Rule

In round-robin scheduling, the process at the front of the ready queue runs for at most one time slice; if it has not finished, it goes to the back of the queue, and the next process runs.

## Key Steps

1. Write the ready processes in a queue, in order, with the time each still needs.
2. Run the front process for one slice, or for less if it needs less, and take that time off what it needs.
3. If it still needs time, move it to the back of the queue; if not, write the time it finished.
4. Repeat until the queue is empty.

## Watch Out

A process that needs less than a slice does not keep the processor for the whole slice: P3's last turn lasts 50 milliseconds, and P1 starts at 450, not at 500.

Round robin gives no priority: a short process does not jump the queue, and P2 waits for P1's first slice even though it needs only one slice itself.

## Diagrams

![A table of three processes that all arrive at time 0, scheduled round robin with slices of 100 milliseconds in the order P1, P2, P3. P1 needs 250 milliseconds of processor time and finishes at 500. P2 needs 100 and finishes at 200. P3 needs 150 and finishes at 450. The first row is marked.](./assets/diagrams/schedule-processes-round-robin-picture-1.svg)

## Connections

- **Interactive lesson:** [Schedule processes round robin on Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/schedule-processes-round-robin/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/schedule-processes-round-robin.md)
- **Previous in unit:** [Follow a process through its states](./follow-a-process-through-its-states.md)
- **Next in unit:** [Give each process its own memory](./give-each-process-its-own-memory.md)
- **Builds on:** [Interleave two ready tasks](../../computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks.md) — A context switch between tasks
- **Builds on:** [Follow a process through its states](../../computer-science-foundations/operating-systems/follow-a-process-through-its-states.md) — A running process that blocks or finishes
- **Builds on:** [Say what an operating system does](../../computer-science-foundations/operating-systems/say-what-an-operating-system-does.md) — The operating system sharing processor time so that no program takes over the computer
