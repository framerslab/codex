---
id: bd2c94bc-a548-58a5-94f6-0c08c25ec0b9
slug: find-a-value-by-its-address
title: Find a value by its address
summary: Numbered lockers let you go straight to locker 10 without opening the others first.
extractiveSummary: Numbered lockers let you go straight to locker 10 without opening the others first.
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
  - computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register
  - computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Find a value by its address

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Memory from gates on [Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/find-a-value-by-its-address/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/find-a-value-by-its-address.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Numbered lockers let you go straight to locker 10 without opening the others first.

## Core Rule

Writing a value at an address replaces what that location held; reading an address gives the value last written there and changes nothing. With n address bits, a memory can name 2 to the power n locations.

## Key Steps

1. Find the location whose address matches.
2. To write, replace that location's value with the new one.
3. To read, copy that location's value and leave it as it is.
4. Leave every other location unchanged.

## Watch Out

An address is not the value stored there: address 10 is the binary number 2, and in the picture it holds 7.

Reading does not remove a value: after address 10 is read it still holds 7, and only a write changes it.

## Diagrams

![A table of a memory of four locations, each with a 2-bit address. Address 00 holds 5, address 01 holds 0, address 10 holds 7, and address 11 holds 2. The third row, address 10, is marked.](./assets/diagrams/find-a-value-by-its-address-picture-1.svg)

## Connections

- **Interactive lesson:** [Find a value by its address on Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/find-a-value-by-its-address/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/find-a-value-by-its-address.md)
- **Previous in unit:** [Group flip-flops into a register](./group-flip-flops-into-a-register.md)
- **Builds on:** [Store a bit when the clock rises](../../computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises.md) — A flip-flop as a cell that stores one bit
