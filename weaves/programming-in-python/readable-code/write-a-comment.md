---
id: 751d2181-8f11-50a4-8374-a570ab74466a
slug: write-a-comment
title: Write a comment
summary: A note penciled in a recipe's margin is not one of the recipe's steps.
extractiveSummary: A note penciled in a recipe's margin is not one of the recipe's steps.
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
  - programming-in-python/quantities-and-text/keep-a-remainder
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/readable-code/choose-a-valid-name
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Write a comment

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Readable code on [Quarry School](https://quarry.school/courses/programming-in-python/readable-code/write-a-comment/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/write-a-comment.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A note penciled in a recipe's margin is not one of the recipe's steps.

## Core Rule

A comment starts with a `#` that is not part of a string literal and ends at the end of the line; Python ignores it.

## Key Steps

1. Write `#` and a space, then the sentence, on a line of its own above the code it explains.
2. For a short note after code on the same line, leave at least two spaces before the `#`.
3. Say why the code does something, not what any reader can already see.

## Watch Out

A `#` inside quotation marks does not start a comment: `print("Bed #2")` prints the hash.

A comment cannot fix a wrong line: Python runs the program exactly as if the comment were not there.

## Diagrams

![A table of three parts of a program. The assignment seeds = 12 is run. A comment that starts with a hash and the words packets is skipped. The string Bed #2 in quotation marks is kept as text, hash and all. The second row is marked.](./assets/diagrams/write-a-comment-picture-1.svg)

## Connections

- **Interactive lesson:** [Write a comment on Quarry School](https://quarry.school/courses/programming-in-python/readable-code/write-a-comment/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/write-a-comment.md)
- **Next in unit:** [Choose a valid name](./choose-a-valid-name.md)
- **Builds on:** [Keep a remainder](../../programming-in-python/quantities-and-text/keep-a-remainder.md) — // giving the number of full groups
