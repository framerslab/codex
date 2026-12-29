---
id: 5cf6921d-848a-5554-93b5-255cbf8b2203
slug: distinguish-working-memory-and-persistent-files
title: Distinguish working memory and persistent files
summary: A whiteboard is quick to write on and is wiped at night; a notebook in the drawer keeps what
  is written in it.
extractiveSummary: A whiteboard is quick to write on and is wiped at night; a notebook in the drawer keeps
  what is written in it.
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
  - computer-science-foundations/instructions-and-running-programs/interleave-two-ready-tasks
  - computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Distinguish working memory and persistent files

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Instructions and running programs on [Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A whiteboard is quick to write on and is wiped at night; a notebook in the drawer keeps what is written in it.

## Core Rule

Main memory holds the running program and its data and loses them without power; storage keeps files when the computer is off. Work survives a power cut only once it has been saved to storage.

## Key Steps

1. For each piece of data, ask where it is held: in memory or in a file on storage.
2. Mark whatever is held only in memory as lost after a power cut.
3. Mark whatever was saved to a file as kept, in the version that was last saved.

## Watch Out

Seeing a document on the screen does not mean it is in a file: until it is saved, it is held in memory and is lost when the power goes.

Some memory chips keep their contents without power, such as the read-only memory that holds a computer's start-up program. The main memory a program works in is the kind that loses them.

## Diagrams

![A table of two places a computer holds data. RAM is fast, and a hard disk is slower. What RAM holds is lost when the power goes; a hard disk keeps it. The hard disk row is marked.](./assets/diagrams/distinguish-working-memory-and-persistent-files-picture-1.svg)

## Connections

- **Interactive lesson:** [Distinguish working memory and persistent files on Quarry School](https://quarry.school/courses/computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/instructions-and-running-programs/distinguish-working-memory-and-persistent-files.md)
- **Previous in unit:** [Interleave two ready tasks](./interleave-two-ready-tasks.md)
- **Builds on:** [Trace registers and a memory address](../../computer-science-foundations/instructions-and-running-programs/trace-registers-and-a-memory-address.md) — The processor fetching its instructions from memory and executing them
