---
id: 01786b5d-94cd-5492-a5cf-89dcab6c1cf3
slug: choose-a-valid-name
title: Choose a valid name
summary: A label on a seed drawer has to follow the drawer's rules, or the drawer cannot be found again.
extractiveSummary: A label on a seed drawer has to follow the drawer's rules, or the drawer cannot be
  found again.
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
  - programming-in-python/readable-code/write-a-comment
  - programming-in-python/quantities-and-text/choose-an-arithmetic-operator
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/readable-code/keep-clear-of-the-keywords
  - programming-in-python/readable-code/name-things-the-pep-8-way
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Choose a valid name

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Readable code on [Quarry School](https://quarry.school/courses/programming-in-python/readable-code/choose-a-valid-name/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/choose-a-valid-name.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A label on a seed drawer has to follow the drawer's rules, or the drawer cannot be found again.

## Core Rule

A name uses letters, digits and underscores, does not start with a digit, and is case-sensitive; a name that breaks the rules is a SyntaxError.

## Key Steps

1. Start the name with a letter or an underscore.
2. Use only letters, digits and underscores after that; join words with `_`, never with a hyphen or a space.
3. Spell the name with the same capitals every time you use it.

## Watch Out

An underscore can start a name, so `_count` is valid, but a digit cannot.

The error from a bad name comes before anything runs: lines above `2nd_bed = 5` in the same file do not print either.

## Diagrams

![A table of four names. bed_2 is valid. _count, which starts with an underscore, is valid. 2nd_bed is not valid, because it starts with a digit. bed-2 is not a name, because a hyphen is not allowed in one. The third row is marked.](./assets/diagrams/choose-a-valid-name-picture-1.svg)

## Connections

- **Interactive lesson:** [Choose a valid name on Quarry School](https://quarry.school/courses/programming-in-python/readable-code/choose-a-valid-name/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/choose-a-valid-name.md)
- **Previous in unit:** [Write a comment](./write-a-comment.md)
- **Next in unit:** [Keep clear of the keywords](./keep-clear-of-the-keywords.md)
- **Builds on:** [Choose an arithmetic operator](../../programming-in-python/quantities-and-text/choose-an-arithmetic-operator.md) — `-` takes one amount away from another
- **Comes back in:** [Keep clear of the keywords](../../programming-in-python/readable-code/keep-clear-of-the-keywords.md) — The rules for a valid name, that capitals count, and the SyntaxError a bad name causes
- **Comes back in:** [Name things the PEP 8 way](../../programming-in-python/readable-code/name-things-the-pep-8-way.md) — The rules for a valid name
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — A name is letters, digits and underscores, never a space
