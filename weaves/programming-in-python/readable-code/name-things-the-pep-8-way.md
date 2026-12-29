---
id: 0477d26d-c080-584d-abd0-1ae5aa45277e
slug: name-things-the-pep-8-way
title: Name things the PEP 8 way
summary: 'A seed store may write every drawer''s label in one pattern: the crop, then the variety.'
extractiveSummary: 'A seed store may write every drawer''s label in one pattern: the crop, then the variety.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - readable-code
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- readable-code
relationships:
  prerequisites: &id001
  - programming-in-python/readable-code/keep-clear-of-the-keywords
  - programming-in-python/functions/give-a-repeated-task-a-name
  - programming-in-python/functions/return-a-result
  - programming-in-python/readable-code/choose-a-valid-name
  - programming-in-python/functions/pass-an-argument
  - programming-in-python/functions/trace-a-local-name
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Name things the PEP 8 way

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Readable code on [Quarry School](https://quarry.school/courses/programming-in-python/readable-code/name-things-the-pep-8-way/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/name-things-the-pep-8-way.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A seed store may write every drawer's label in one pattern: the crop, then the variety.

## Core Rule

PEP 8 writes function and variable names in lowercase with underscores, class names in CapWords and constants in capitals with underscores.

## Key Steps

1. Name a function or a variable with lowercase words joined by `_`, such as `packets_left`.
2. Expect a CapWords name, such as `SeedPacket`, to be a class name in code that follows PEP 8; Python itself does not check the style.
3. Write the name of a value the program keeps fixed in capitals, such as `MAX_PACKETS = 20`, usually at module level, outside any function.

## Watch Out

Capitals do not make a value constant: Python lets a later line assign `MAX_PACKETS = 30`. The capitals are a promise to the reader, not a rule Python checks.

CapWords is for classes; a function written `PacketsLeft` still runs, because it is a valid name, but it looks like a class name in the style PEP 8 sets.

## Diagrams

![A table of four kinds of names and the style PEP 8 gives each. A function is written packets_left. A variable is written seeds_used. A class is written SeedPacket. A constant is written MAX_PACKETS. The fourth row is marked.](./assets/diagrams/name-things-the-pep-8-way-picture-1.svg)

## Connections

- **Interactive lesson:** [Name things the PEP 8 way on Quarry School](https://quarry.school/courses/programming-in-python/readable-code/name-things-the-pep-8-way/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/name-things-the-pep-8-way.md)
- **Previous in unit:** [Keep clear of the keywords](./keep-clear-of-the-keywords.md)
- **Next in unit:** [Space a line for a reader](./space-a-line-for-a-reader.md)
- **Builds on:** [Give a repeated task a name](../../programming-in-python/functions/give-a-repeated-task-a-name.md) — Defining a function with def and calling it
- **Builds on:** [Return a result](../../programming-in-python/functions/return-a-result.md) — A function returning a value to its caller
- **Builds on:** [Choose a valid name](../../programming-in-python/readable-code/choose-a-valid-name.md) — The rules for a valid name
- **Builds on:** [Pass an argument](../../programming-in-python/functions/pass-an-argument.md) — A call's argument fills the def line's parameter
- **Builds on:** [Trace a local name](../../programming-in-python/functions/trace-a-local-name.md) — A function reading a name bound at the top level of the file
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — What PEP 8 is: the style guide most Python projects follow
