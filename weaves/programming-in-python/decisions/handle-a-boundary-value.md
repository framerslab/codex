---
id: 73173053-669e-5b0d-8807-cb51e6fd52ae
slug: handle-a-boundary-value
title: Handle a boundary value
summary: Imagine a courier whose price depends on a parcel's weight.
extractiveSummary: Imagine a courier whose price depends on a parcel's weight.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - decisions
tags:
- computing
- decisions
- distilled-summary
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/decisions/choose-a-branch
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/decisions/combine-two-conditions
  - programming-in-python/decisions/trace-a-ticket-rule
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Handle a boundary value

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Decisions on [Quarry School](https://quarry.school/courses/programming-in-python/decisions/handle-a-boundary-value/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/handle-a-boundary-value.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine a courier whose price depends on a parcel's weight. The rule is invented for this lesson, and the parcel program below follows it. A weight of `2` or less costs `4` coins. A weight above `2` and up to `10` costs `9` coins. Any heavier parcel costs `15` coins. Most weights sit well inside one price band. A weight of exactly `2` or exactly `10` sits where one price ends and the next begins. Python picks one of the three outcomes by asking conditions in order.

## Core Rule

In an `if`, `elif`, `else` chain Python works out the conditions in order and runs the block of the first one that is true. No later branch is tested or run. If every condition is false, the `else` block runs, and if there is no `else`, no block of the chain runs.

`<=` and `>=` include the value they are compared with. `<` and `>` leave it out.

## Key Steps

1. List the values where the rule changes. In the parcel rule they are 2 and 10.
2. For each one, read the words of the rule and decide which side the value itself belongs to. The rule says up to 2, so 2 stays with the lighter parcels.
3. Use `if` for the first band, `elif` for each middle band and `else` for what is left. Put the conditions in order from one end of the range. The parcel program starts from the lowest cutoff.
4. Pick test values: each boundary value and the whole number on the other side of the change. The rule keeps 2 in the lower band, so the other side starts at 3. It keeps 10 in the middle band, so the other side starts at 11. The test values are 2, 3, 10 and 11.
5. Work out the expected price for each test value by hand, from the words of the rule.

## Watch Out

Writing `<` where the rule needs `<=` moves one value to the wrong side. With `weight < 2`, a parcel with a weight of `2` costs `9` coins. Every other whole-number weight is still priced correctly, so the mistake shows only in a test with 2.

Using a second `if` where the rule needs `elif` is the other common slip. Two separate `if` statements are two separate decisions, and Python tests each one it reaches. With `if weight <= 2:` followed by `if weight <= 10:`, a parcel with a weight of `2` passes both, and the second block replaces the price of `4` with `9`. An `elif` is tested only when every condition above it in the same chain was false.

## Diagrams

![A table of four test weights. A weight of 2 passes the test weight <= 2 and costs 4. A weight of 3 first passes weight <= 10 and costs 9. A weight of 10 also first passes weight <= 10 and costs 9. A weight of 11 passes neither test and costs 15. The rows for the boundary values 2 and 10 are marked.](./assets/diagrams/handle-a-boundary-value-picture-1.svg)

## Connections

- **Interactive lesson:** [Handle a boundary value on Quarry School](https://quarry.school/courses/programming-in-python/decisions/handle-a-boundary-value/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/handle-a-boundary-value.md)
- **Previous in unit:** [Choose a branch](./choose-a-branch.md)
- **Next in unit:** [Combine two conditions](./combine-two-conditions.md)
- **Builds on:** [Choose a branch](../../programming-in-python/decisions/choose-a-branch.md) — Using `else` for the price when the earlier conditions are false
- **Comes back in:** [Trace a ticket rule](../../programming-in-python/decisions/trace-a-ticket-rule.md) — Checking which ticket price applies when a strict comparison excludes the age cutoff
