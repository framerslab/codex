---
id: 3602efeb-2527-58da-a9f5-6581bf8c96a4
slug: draw-repeatable-random-numbers
title: Draw repeatable random numbers
summary: A shuffled deck deals the same hand twice when it is stacked the same way before each deal.
extractiveSummary: A shuffled deck deals the same hand twice when it is stacked the same way before each
  deal.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - organize-a-small-program
tags:
- computing
- distilled-summary
- organize-a-small-program
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/organize-a-small-program/read-a-qualified-name
  - programming-in-python/organize-a-small-program/import-a-standard-module
  - programming-in-python/repeated-work/choose-the-bounds-of-range
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/organize-a-small-program/document-a-function-with-a-docstring
  - ai-engineering/models-and-prompting/how-llms-tokenize-and-generate
  - machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Draw repeatable random numbers

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Organize a small program on [Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/draw-repeatable-random-numbers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/draw-repeatable-random-numbers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A shuffled deck deals the same hand twice when it is stacked the same way before each deal.

## Core Rule

`random.randint(a, b)` returns an integer N with a <= N <= b; `random.choice(seq)` returns one item of a sequence that is not empty; `random.seed(n)` sets the starting value, and reusing the same seed reproduces the same sequence.

## Key Steps

1. Write `import random` at the top of the file.
2. To make a run repeatable, call `random.seed` once with a number before any draw.
3. Draw with `random.randint(a, b)` for a number from a to b, or `random.choice(items)` for one item of a list that is not empty.
4. Run the file twice and compare: with the seed, the lines match.

## Watch Out

`randint` includes both ends: `random.randint(1, 6)` can give 6, while `range(1, 6)` stops at 5.

Setting the same seed at the start of every pass of a loop makes every pass start the sequence over, so with seed 5 each pass draws the same first number. Seed once, before the draws.

## Diagrams

![A table of three calls from the random module. randint of 1 and 6 can give any whole number from 1 to 6, both ends included. randint of 0 and 1 gives 0 or 1. choice of a list of crops gives one of its items. The first row is marked.](./assets/diagrams/draw-repeatable-random-numbers-picture-1.svg)

## Connections

- **Interactive lesson:** [Draw repeatable random numbers on Quarry School](https://quarry.school/courses/programming-in-python/organize-a-small-program/draw-repeatable-random-numbers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/organize-a-small-program/draw-repeatable-random-numbers.md)
- **Previous in unit:** [Read a qualified name](./read-a-qualified-name.md)
- **Next in unit:** [Document a function with a docstring](./document-a-function-with-a-docstring.md)
- **Builds on:** [Import a standard module](../../programming-in-python/organize-a-small-program/import-a-standard-module.md) — Importing a standard module and calling its functions by the module's name
- **Builds on:** [Choose the bounds of range](../../programming-in-python/repeated-work/choose-the-bounds-of-range.md) — range() stopping before its end value
- **Comes back in:** [Tokenization, context, and sampling](../../ai-engineering/models-and-prompting/how-llms-tokenize-and-generate.md) — Passing a random seed makes sampled tokens more stable from run to run, as seeding a random generator makes its draws repeat.
- **Comes back in:** [Framing tasks and data splits](../../machine-learning/ml-workflow-and-linear-models/problem-framing-and-data-splits.md) — Setting a fixed random seed makes train, validation, and test splits reproducible across runs.
