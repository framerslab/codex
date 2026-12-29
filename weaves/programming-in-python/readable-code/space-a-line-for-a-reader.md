---
id: 0eda2fd1-5c7b-5bfa-9cfc-da95908a07e5
slug: space-a-line-for-a-reader
title: Space a line for a reader
summary: A list written with gaps between the items is quicker to read than one run together.
extractiveSummary: A list written with gaps between the items is quicker to read than one run together.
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
  - programming-in-python/functions/return-a-result
  - programming-in-python/functions/give-a-repeated-task-a-name
  - programming-in-python/readable-code/name-things-the-pep-8-way
  - programming-in-python/quantities-and-text/group-a-calculation
  - programming-in-python/decisions/ask-a-true-or-false-question
  - programming-in-python/functions/pass-an-argument
  - programming-in-python/quantities-and-text/keep-a-remainder
  - programming-in-python/readable-code/choose-a-valid-name
  - programming-in-python/quantities-and-text/choose-an-arithmetic-operator
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Space a line for a reader

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Readable code on [Quarry School](https://quarry.school/courses/programming-in-python/readable-code/space-a-line-for-a-reader/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/space-a-line-for-a-reader.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A list written with gaps between the items is quicker to read than one run together.

## Core Rule

PEP 8 uses a single space on each side of assignment and comparisons, 4 spaces for each level of indentation, and lines of at most 79 characters. Outside a string, a space between two parts of a statement, such as around `=` or after a comma, does not change its result; a space inside a string changes the string, and a space inside a name, a number or an operator such as `==` splits it in two.

## Key Steps

1. Put one space on each side of `=`, `==`, `<` and the other comparisons.
2. Put a space after each comma that separates two items, as in `share(12, 4)`.
3. Indent each level of a block with 4 spaces, and break a line that runs past 79 characters.

## Watch Out

The spaces between the numbers and operators of a sum change nothing, but a space at the start of a statement does: it changes the statement's indent, which decides the block the line belongs to, and an indent that matches no outer level, when a line moves back out of a block, stops the file with an error.

Spacing does not change the order of operations: `3+4 * 2` is still 11, and spacing that suggests otherwise only misleads the reader.

## Diagrams

![A table of the same sum written two ways. Written as a=3+4*2 with no spaces, it gives 11. Written as b = 3 + 4*2, with spaces around the equals sign and the plus sign, it also gives 11. The second row is marked.](./assets/diagrams/space-a-line-for-a-reader-picture-1.svg)

## Connections

- **Interactive lesson:** [Space a line for a reader on Quarry School](https://quarry.school/courses/programming-in-python/readable-code/space-a-line-for-a-reader/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/space-a-line-for-a-reader.md)
- **Previous in unit:** [Name things the PEP 8 way](./name-things-the-pep-8-way.md)
- **Builds on:** [Return a result](../../programming-in-python/functions/return-a-result.md) — A function returning a value to its caller
- **Builds on:** [Give a repeated task a name](../../programming-in-python/functions/give-a-repeated-task-a-name.md) — An indented body belongs to its def line
- **Builds on:** [Name things the PEP 8 way](../../programming-in-python/readable-code/name-things-the-pep-8-way.md) — What PEP 8 is: the style guide most Python projects follow
- **Builds on:** [Group a calculation](../../programming-in-python/quantities-and-text/group-a-calculation.md) — Without parentheses, Python multiplies before it adds
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — == compares two values and gives True or False
- **Builds on:** [Pass an argument](../../programming-in-python/functions/pass-an-argument.md) — Arguments fill the parameters in order
- **Builds on:** [Keep a remainder](../../programming-in-python/quantities-and-text/keep-a-remainder.md) — // giving the number of full groups
- **Builds on:** [Choose a valid name](../../programming-in-python/readable-code/choose-a-valid-name.md) — A name is letters, digits and underscores, never a space
