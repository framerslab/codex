---
id: 36213c96-3967-5987-a12a-12b2148050b8
slug: translate-one-line-for-two-machines
title: Translate one line for two machines
summary: A recipe written in words can be followed in any kitchen; the knob settings that carry it out
  differ from one oven to the next.
extractiveSummary: A recipe written in words can be followed in any kitchen; the knob settings that carry
  it out differ from one oven to the next.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - from-source-code-to-machine-code
tags:
- computer-science-foundations
- computing
- distilled-summary
- from-source-code-to-machine-code
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/from-source-code-to-machine-code/compare-compiled-and-interpreted-programs
  - computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions
  - computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Translate one line for two machines

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → From source code to machine code on [Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A recipe written in words can be followed in any kitchen; the knob settings that carry it out differ from one oven to the next.

## Core Rule

Each kind of processor has its own instruction set, so the same high-level line becomes different machine code on different machines. In this unit, Pocket B's codes are LOAD 1000, ADD 1001, SUB 1010, STORE 1011 and HALT 1111, and its address bits are read as on the Pocket computer.

## Key Steps

1. Translate the line into instructions with names replaced by cells, as in the first lesson.
2. Add HALT at the end of the program.
3. For each machine, write each instruction's operation code from that machine's list.
4. Write the cell number in the last 4 bits, read as a binary number; for HALT, which names no cell, write 0000.
5. Keep the two translations apart: each runs only on its own machine.

## Watch Out

Copying the Pocket computer's bits to Pocket B does not run the program there: Pocket B reads 0001 as no instruction at all.

The source line does not change between machines; only its translation does. A programmer who writes `c = a - b` writes it once.

## Connections

- **Interactive lesson:** [Translate one line for two machines on Quarry School](https://quarry.school/courses/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines.md)
- **Previous in unit:** [Compare compiled and interpreted programs](./compare-compiled-and-interpreted-programs.md)
- **Builds on:** [Translate one line into instructions](../../computer-science-foundations/from-source-code-to-machine-code/translate-one-line-into-instructions.md) — Translating a line into instructions with names replaced by cells
- **Builds on:** [Decode an invented instruction](../../computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction.md) — The Pocket computer's operation codes and its 4-bit address field
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
