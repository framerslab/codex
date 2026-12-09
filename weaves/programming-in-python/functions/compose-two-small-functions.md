---
id: 4334b5ef-31fb-57f9-a547-6ebda541fe91
slug: compose-two-small-functions
title: Compose two small functions
summary: A stall at a market works out a bill in three small jobs.
extractiveSummary: A stall at a market works out a bill in three small jobs.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - functions
tags:
- computing
- distilled-summary
- functions
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/functions/trace-a-local-name
  - programming-in-python/functions/return-a-result
  - programming-in-python/quantities-and-text/choose-an-arithmetic-operator
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Compose two small functions

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Functions on [Quarry School](https://quarry.school/courses/programming-in-python/functions/compose-two-small-functions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/compose-two-small-functions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A stall at a market works out a bill in three small jobs. One person multiplies the price by the number of items. A second adds a bag fee to a small order. A third writes the line on the receipt. Each person can be checked alone, and the bill passes from one to the next.

## Core Rule

Python works out every argument of a call before the call begins. When an argument is itself a call, that call finishes first and its return value becomes the argument of the call that receives it. For the receiving call to get a value other than `None`, the inner function has to return one.

## Key Steps

1. Write the task as a list of small jobs, each one taking some values and giving one value back.
2. Write one function for each job, with a parameter for each value it takes. Return its result.
3. Test each function that calls no other function alone, with a few arguments, including any boundary value. Compare with results worked out by hand.
4. Join the functions by passing one call as the argument of another, or by giving a result a name and passing the name. Then test the joined function in the same way.
5. Trace a joined line by working out each argument before the call that receives it, and replace each finished call with the value it returns.

## Watch Out

A function that prints where it should return breaks the chain. If `subtotal` displayed the product and had no `return` line, `with_fee` would receive `None`. The comparison `None < 20` would then stop the program with a TypeError, because Python provides no order comparison between `None` and a number. Return from every function whose value another function needs.

The other slip is one long function that does every job. Split it where one value is finished and the next job begins, so that each job can be called and tested by its own name.

## Connections

- **Interactive lesson:** [Compose two small functions on Quarry School](https://quarry.school/courses/programming-in-python/functions/compose-two-small-functions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/compose-two-small-functions.md)
- **Previous in unit:** [Trace a local name](./trace-a-local-name.md)
- **Builds on:** [Return a result](../../programming-in-python/functions/return-a-result.md) — Taking one function's returned value as another call's argument
- **Builds on:** [Choose an arithmetic operator](../../programming-in-python/quantities-and-text/choose-an-arithmetic-operator.md) — Multiplying unit price by quantity
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
