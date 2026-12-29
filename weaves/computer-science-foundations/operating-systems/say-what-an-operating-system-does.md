---
id: e02aab45-5265-5b6e-81f0-e596e338239f
slug: say-what-an-operating-system-does
title: Say what an operating system does
summary: A library's staff decide who uses which room and when, so that many readers can share one building.
extractiveSummary: A library's staff decide who uses which room and when, so that many readers can share
  one building.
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
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/operating-systems/follow-a-process-through-its-states
  - computer-science-foundations/operating-systems/schedule-processes-round-robin
  - computer-science-foundations/operating-systems/give-each-process-its-own-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Say what an operating system does

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Operating systems on [Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/say-what-an-operating-system-does/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/say-what-an-operating-system-does.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A library's staff decide who uses which room and when, so that many readers can share one building.

## Core Rule

An operating system manages the computer's resources, deciding which program gets processor time and memory and when, and it provides common services that programs ask for with system calls.

## Key Steps

1. Name the resource a program needs: processor time, memory, or a device such as a disk.
2. Say what the operating system decides about it: who gets it, how much and when.
3. For a device, say that the program asks the operating system with a system call, and the operating system does the work.

## Watch Out

The operating system is not the programs a person opens, such as a browser or a game: those are applications, and the operating system is the software that manages the computer for them.

A program does not reach the disk or the network directly: it asks the operating system, which acts as the intermediary.

## Diagrams

![A table of three resources and what the operating system gives each program of them. Of the processor, it gives turns of time. Of memory, it gives each program a space of its own. Of the disk and the network, it gives a common way to use them. The first row is marked.](./assets/diagrams/say-what-an-operating-system-does-picture-1.svg)

## Connections

- **Interactive lesson:** [Say what an operating system does on Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/say-what-an-operating-system-does/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/say-what-an-operating-system-does.md)
- **Next in unit:** [Follow a process through its states](./follow-a-process-through-its-states.md)
- **Builds on:** [Interleave two ready tasks](../../computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks.md) — Several tasks sharing one processor by taking turns
- **Comes back in:** [Follow a process through its states](../../computer-science-foundations/operating-systems/follow-a-process-through-its-states.md) — The operating system giving out processor time
- **Comes back in:** [Schedule processes round robin](../../computer-science-foundations/operating-systems/schedule-processes-round-robin.md) — The operating system sharing processor time so that no program takes over the computer
- **Comes back in:** [Give each process its own memory](../../computer-science-foundations/operating-systems/give-each-process-its-own-memory.md) — The operating system giving each program its own space in memory
