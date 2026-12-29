---
id: 21e071e3-912c-5ee3-9b06-23a44357964c
slug: keep-a-running-total
title: Keep a running total
summary: Picture a cashier starting a sale at 0.
extractiveSummary: Picture a cashier starting a sale at 0.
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
  - programming-in-python/repeated-work/trace-a-while-loop
  - programming-in-python/repeated-work/read-a-for-loop
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/repeated-work/stop-a-search-at-a-match
  - programming-in-python/lists-and-dictionaries/count-repeated-labels
  - programming-in-python/define-your-own-objects/give-a-class-a-method
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Keep a running total

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Repeated work on [Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/keep-a-running-total/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/keep-a-running-total.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a cashier starting a sale at 0. Each item adds its price, and the screen shows the total so far.

## Core Rule

A running total or a count is set to its starting value before the loop and changed inside the body, so each pass builds on the last. The biggest value so far starts with the first value and is replaced inside the loop when an `if` finds a bigger one. `x += 1` adds 1 to `x`.

## Key Steps

1. Decide what to keep: a total, a count or the biggest value.
2. Before the loop, give it a starting value: 0 for a total or a count, the first value for the biggest. A line such as `total = total + steps` reads the name before it changes it, so the name needs a value first.
3. Inside the body, change it on the passes that need it: add each value to a total, add 1 when a pass matches, or replace the biggest when an `if` finds a bigger value.
4. After the loop, use the result: display it, or, when the count is above 0, divide the total by the count for an average.
5. Trace two passes by hand and check that the value after each pass builds on the one before.

## Watch Out

A total set to 0 at the top of the body starts again on every pass. With `total = 0` as the body's first line, the step program would display `Total: 4000`, the last day's steps alone, and `Average: 1000.0`, that one day divided by 4. Put the starting value above the `for` line.

Starting the biggest value at 0 goes wrong when every value is below 0: no value is bigger than 0, so the program would display 0, a number that was never read. Start with the first value instead, as the worked example does.

## Diagrams

![A table of the four passes of the step-count program. The total starts at 0. After the first pass it is 4000, after the second 10500, after the third 16000 and after the fourth 20000. The values are the input of the first worked example. The last row is marked.](./assets/diagrams/keep-a-running-total-picture-1.svg)

## Connections

- **Interactive lesson:** [Keep a running total on Quarry School](https://quarry.school/courses/programming-in-python/repeated-work/keep-a-running-total/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/repeated-work/keep-a-running-total.md)
- **Previous in unit:** [Trace a while loop](./trace-a-while-loop.md)
- **Next in unit:** [Stop a search at a match](./stop-a-search-at-a-match.md)
- **Builds on:** [Read a for loop](../../programming-in-python/repeated-work/read-a-for-loop.md) — Adding a value once for each item in a sequence
- **Comes back in:** [Count repeated labels](../../programming-in-python/lists-and-dictionaries/count-repeated-labels.md) — Updating a running count once per item
- **Comes back in:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — The short form `+=` adds to a value and keeps the result: `count += 1` adds 1 to `count`, much like `count = count + 1`
