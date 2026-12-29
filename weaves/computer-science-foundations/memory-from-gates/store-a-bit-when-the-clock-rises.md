---
id: b8aef85f-501c-5413-b71c-cf2c736fb5f0
slug: store-a-bit-when-the-clock-rises
title: Store a bit when the clock rises
summary: A photograph keeps what was in front of the camera at the moment the shutter clicked, whatever
  moves after.
extractiveSummary: A photograph keeps what was in front of the camera at the moment the shutter clicked,
  whatever moves after.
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
  - computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register
  - computer-science-foundations/memory-from-gates/find-a-value-by-its-address
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Store a bit when the clock rises

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Memory from gates on [Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A photograph keeps what was in front of the camera at the moment the shutter clicked, whatever moves after.

## Core Rule

At each rising edge of the clock, a D flip-flop's Q becomes the value of D; between rising edges, Q stays as it is, whatever D does.

## Key Steps

1. Write the starting value of Q.
2. Go through the moments in order, and at each rising edge set Q to the value of D at that moment.
3. At every other moment, copy Q from the row before.

## Watch Out

A D flip-flop does not follow D while the clock is high: in the fourth row of the trace D is 1 and the clock is high, and Q stays 0 until the next rising edge. A transparent latch, by contrast, would follow D while enabled.

Some flip-flops change on the falling edge, from high to low, instead; this unit's flip-flops change on the rising edge.

## Diagrams

![A table of four moments of a D flip-flop, starting with Q = 0. The clock rises with D = 1, and Q becomes 1. The clock is high and D changes to 0, and Q stays 1. The clock falls with D = 0, and Q stays 1. The clock rises with D = 0, and Q becomes 0. The fourth row is marked.](./assets/diagrams/store-a-bit-when-the-clock-rises-picture-1.svg)

## Connections

- **Interactive lesson:** [Store a bit when the clock rises on Quarry School](https://quarry.school/courses/computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/memory-from-gates/store-a-bit-when-the-clock-rises.md)
- **Previous in unit:** [Hold a bit with a latch](./hold-a-bit-with-a-latch.md)
- **Next in unit:** [Group flip-flops into a register](./group-flip-flops-into-a-register.md)
- **Builds on:** [Hold a bit with a latch](../../computer-science-foundations/memory-from-gates/hold-a-bit-with-a-latch.md) — A latch: gates joined so they hold one bit
- **Comes back in:** [Group flip-flops into a register](../../computer-science-foundations/memory-from-gates/group-flip-flops-into-a-register.md) — A D flip-flop taking its D input at a rising edge
- **Comes back in:** [Find a value by its address](../../computer-science-foundations/memory-from-gates/find-a-value-by-its-address.md) — A flip-flop as a cell that stores one bit
