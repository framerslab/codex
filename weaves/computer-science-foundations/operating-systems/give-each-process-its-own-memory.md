---
id: 39142282-d1da-535c-aacb-91c2cc9722e8
slug: give-each-process-its-own-memory
title: Give each process its own memory
summary: Two letters can both be addressed to Flat 1 if they go to different buildings, and the post office
  knows which building is meant.
extractiveSummary: Two letters can both be addressed to Flat 1 if they go to different buildings, and
  the post office knows which building is meant.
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
  - computer-science-foundations/operating-systems/schedule-processes-round-robin
  - computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address
  - computer-science-foundations/operating-systems/follow-a-process-through-its-states
  - computer-science-foundations/operating-systems/say-what-an-operating-system-does
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Give each process its own memory

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Operating systems on [Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/give-each-process-its-own-memory/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/give-each-process-its-own-memory.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two letters can both be addressed to Flat 1 if they go to different buildings, and the post office knows which building is meant.

## Core Rule

The operating system maps each virtual address a process uses to a physical address; the same virtual address in two processes maps to two different physical addresses, so each process has its own memory.

## Key Steps

1. Find the process that names the address.
2. Look up where that process's addresses start in physical memory, in this lesson's map.
3. Add the virtual address to that start to get the physical address.

## Watch Out

In this lesson's map, two processes that use the same virtual address do not share memory: A's address 100 and B's address 100 are different physical places, and a write to one leaves the other unchanged.

A program does not choose its physical addresses: it uses virtual ones, and the operating system, with the hardware, does the mapping.

## Diagrams

![A table of two processes that both use virtual address 100. In this lesson's invented map, process A's addresses start at physical address 1000, so its address 100 is physical address 1100; process B's start at 2000, so its address 100 is physical address 2100. The second row is marked.](./assets/diagrams/give-each-process-its-own-memory-picture-1.svg)

## Connections

- **Interactive lesson:** [Give each process its own memory on Quarry School](https://quarry.school/courses/computer-science-foundations/operating-systems/give-each-process-its-own-memory/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/operating-systems/give-each-process-its-own-memory.md)
- **Previous in unit:** [Schedule processes round robin](./schedule-processes-round-robin.md)
- **Builds on:** [Trace registers and a memory address](../../computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md) — Memory addresses that name cells of memory
- **Builds on:** [Follow a process through its states](../../computer-science-foundations/operating-systems/follow-a-process-through-its-states.md) — A process as a program being run, each with its own memory and state
- **Builds on:** [Say what an operating system does](../../computer-science-foundations/operating-systems/say-what-an-operating-system-does.md) — The operating system giving each program its own space in memory
