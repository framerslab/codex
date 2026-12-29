---
id: 5c736ac8-6fa4-5aa1-a8bc-d74f402e063f
slug: decode-an-invented-instruction
title: Decode an invented instruction
summary: A note in a club's own shorthand makes sense only to members who know the shorthand.
extractiveSummary: A note in a club's own shorthand makes sense only to members who know the shorthand.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address
  - computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Decode an invented instruction

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Instructions and running programs on [Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A note in a club's own shorthand makes sense only to members who know the shorthand.

## Core Rule

On the Pocket computer an instruction is 8 bits: the first 4 are the operation code, read in the unit's list of codes, and the last 4 are an address from 0 to 15, read as a binary number, which HALT ignores. Instructions and numbers share one memory.

## Key Steps

1. Split the 8 bits into the first 4 and the last 4.
2. Look up the first 4 in the unit's list of operation codes.
3. Unless the code is HALT, read the last 4 as a binary number with place values 8, 4, 2 and 1: that is the address.
4. Say the instruction in words, such as ADD 13: add the number in cell 13 to A.

## Watch Out

Reading all 8 bits as one number gives 45 for 0010 1101: a value, not an instruction. Split the bits first. The same bits act as an instruction only when the processor fetches them as one.

Reading the address bits from the wrong end turns 1101 into 1011, which is 11 instead of 13, so the ADD would read cell 11 instead of cell 13.

## Diagrams

![A table of one instruction of the Pocket computer split in two. The first four bits, 0010, are the operation code, ADD. The last four bits, 1101, are the address 13. Together, 0010 1101 is the instruction ADD 13. The last row is marked.](./assets/diagrams/decode-an-invented-instruction-picture-1.svg)

## Connections

- **Interactive lesson:** [Decode an invented instruction on Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/decode-an-invented-instruction.md)
- **Next in unit:** [Trace registers and a memory address](./trace-registers-and-a-memory-address.md)
- **Comes back in:** [Trace registers and a memory address](../../computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md) — Identifying each fetched instruction's operation and, unless it is HALT, reading its address from the last four bits
- **Comes back in:** [Translate one line for two machines](../../computer-science-foundations/from-source-code-to-machine-code/translate-one-line-for-two-machines.md) — The Pocket computer's operation codes and its 4-bit address field
