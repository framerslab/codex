---
id: b8db2f61-dbaa-5be9-9eb4-b8bfb25c9ef8
slug: choose-the-bounds-of-range
title: Choose the bounds of range
summary: A row of seats is numbered from a first seat up to a sign that says where the row ends.
extractiveSummary: A row of seats is numbered from a first seat up to a sign that says where the row ends.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - repeated-work
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- repeated-work
relationships:
  prerequisites: &id001
  - programming-in-python/repeated-work/read-a-for-loop
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/repeated-work/trace-a-while-loop
  - programming-in-python/organize-a-small-program/draw-repeatable-random-numbers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Choose the bounds of range

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Repeated work on [Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/choose-the-bounds-of-range/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/choose-the-bounds-of-range.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A row of seats is numbered from a first seat up to a sign that says where the row ends. The sign itself is not a seat.

## Core Rule

`range(stop)` gives the whole numbers from 0 up to but not including `stop`. `range(start, stop)` starts at `start` when `start` is below `stop`, and is empty otherwise. `range(start, stop, step)` moves by `step` each time and holds the numbers below `stop` for a positive step, or above `stop` for a negative one. `stop` is never included, and a step of 0 raises a ValueError.

## Key Steps

1. Write the first number you want. That is `start`. It can be left out when it is 0 and no step is given, because a step needs a start before it.
2. Choose the step. Leave it out to count up by 1, write a bigger number as the third number to skip, or a negative one to count down.
3. Write the last number you want, and check that counting from `start` by the step lands on it; if it does not, change the start or the step. Then set `stop` past it, no more than one step beyond it: above it when counting up, below it when counting down. For a count up by 1, `stop` is the last number plus 1. In `range(10, 0, -3)` the last number is 1, and the stop 0 lies below it, within one step of 3.
4. Check the count: for a step of 1 and a `stop` above `start`, `range(start, stop)` gives `stop` minus `start` numbers.
5. Write out the numbers the range gives, or note that it gives none, and compare them with what you wanted.

## Watch Out

The usual slip is a stop one short. `range(1, 5)` ends at 4, so a loop meant to count to 5 needs `range(1, 6)`. Write out the last number of the range before you run the program.

Counting down needs a negative step. `range(5, 1)` holds no numbers, because its step is 1 and 5 is not below 1. The loop makes no passes and nothing is displayed. Write `range(5, 1, -1)` for 5, 4, 3 and 2.

## Diagrams

![A table of three calls of range. range(5) gives 0 1 2 3 4. range(1, 6) gives 1 2 3 4 5. range(5, 0, -1) gives 5 4 3 2 1. Each list starts at the start and moves by the step up to, but not including, the stop, as the rule of this lesson says. The row for range(1, 6) is marked.](./assets/diagrams/choose-the-bounds-of-range-picture-1.svg)

## Connections

- **Interactive lesson:** [Choose the bounds of range on Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/choose-the-bounds-of-range/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/choose-the-bounds-of-range.md)
- **Previous in unit:** [Read a for loop](./read-a-for-loop.md)
- **Next in unit:** [Trace a while loop](./trace-a-while-loop.md)
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — Supplying the for loop's sequence of items
- **Comes back in:** [Draw repeatable random numbers](../../programming-in-python/organize-a-small-program/draw-repeatable-random-numbers.md) — range() stopping before its end value
