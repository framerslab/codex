---
id: 12347703-09f5-5c2a-af33-388b330e7f46
slug: group-flip-flops-into-a-register
title: Group flip-flops into a register
summary: A row of light switches can show a number in binary, one switch for each bit.
extractiveSummary: A row of light switches can show a number in binary, one switch for each bit.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - memory-from-gates
tags:
- computer-science-foundations
- computing
- distilled-summary
- memory-from-gates
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/memory-from-gates/find-a-value-by-its-address
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Group flip-flops into a register

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Memory from gates on [Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A row of light switches can show a number in binary, one switch for each bit.

## Core Rule

A register of n bits is n flip-flops sharing one clock; at each rising edge it takes all n of its D inputs at once and holds them until the next rising edge.

## Key Steps

1. Write the bits on the register's D inputs, one for each flip-flop.
2. At a rising edge, copy all of them to the register's outputs at once.
3. Between edges, keep the register's value as it is.
4. Read the outputs as one binary number.

## Watch Out

A register does not take a new value bit by bit as its inputs change: between edges its inputs can change many times and it keeps its old value until the next rising edge.

A register is not the computer's main memory: a processor has only a small amount of register storage, and data comes into registers from the larger main memory.

## Diagrams

![A table of the four flip-flops of a 4-bit register at a rising edge of the clock. Bit 3 takes 1, bit 2 takes 0, bit 1 takes 1, and bit 0 takes 1, so the register holds 1011, which is 11. All four rows are marked.](./assets/diagrams/group-flip-flops-into-a-register-picture-1.svg)

## Connections

- **Interactive lesson:** [Group flip-flops into a register on Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register.md)
- **Previous in unit:** [Store a bit when the clock rises](./store-a-bit-when-the-clock-rises.md)
- **Next in unit:** [Find a value by its address](./find-a-value-by-its-address.md)
- **Builds on:** [Store a bit when the clock rises](../../computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises.md) — A D flip-flop taking its D input at a rising edge
