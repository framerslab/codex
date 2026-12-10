---
id: 7a6ab22d-e6d7-5606-8f63-4ce6f9dabcba
slug: read-a-two-state-predicate
title: Read a two-state predicate
summary: A librarian looks at the four slots on a returns cart.
extractiveSummary: A librarian looks at the four slots on a returns cart.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - reason-with-true-and-false
tags:
- computer-science-foundations
- computing
- distilled-summary
- quarry-school
- reason-with-true-and-false
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - computer-science-foundations/reason-with-true-and-false/fill-an-and-table
  - computer-science-foundations/reason-with-true-and-false/fill-an-or-table
  - computer-science-foundations/reason-with-true-and-false/negate-a-condition
  - computer-science-foundations/algorithms-on-paper/trace-a-decision
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Read a two-state predicate

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Reason with true and false on [Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A librarian looks at the four slots on a returns cart. Each slot is a place for a book. Three slots hold books, so they are occupied. The fourth is empty, so it is free.

## Core Rule

This paper model uses one or more labeled slots, each with a known state. For each slot, record the Boolean answer to “Is this slot free?” Use true for free and false for occupied.

Use the states from one moment and keep them fixed while you work. The rule here covers a fixed set of slots with no missing states. For the whole set, give true if one or more slots are free. Give false if zero slots are free.

## Key Steps

1. Write the total number of slots and the number occupied.
2. Subtract the occupied count from the total. Give true if the free count is one or more. Give false if it is zero.
3. To check, draw one box per slot and start with every box unmarked. Visit the slots once in label order. Mark each occupied box and leave each free box unmarked. Stop after the last label. Count the unmarked boxes and use that count to answer the question again.

## Watch Out

On the returns cart, the count 1 answers “How many slots are free?” That one free slot makes the answer to “Is at least one slot free?” true. Keep the free count and the predicate result on separate lines.

## Connections

- **Interactive lesson:** [Read a two-state predicate on Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate.md)
- **Next in unit:** [Fill an AND table](./fill-an-and-table.md)
- **Comes back in:** [Fill an AND table](../../computer-science-foundations/reason-with-true-and-false/fill-an-and-table.md) — Evaluating conditions as true or false for particular inputs
- **Comes back in:** [Fill an OR table](../../computer-science-foundations/reason-with-true-and-false/fill-an-or-table.md) — Giving each observation a Boolean value
- **Comes back in:** [Negate a condition](../../computer-science-foundations/reason-with-true-and-false/negate-a-condition.md) — Reading a predicate's known truth value
- **Comes back in:** [Trace a decision](../../computer-science-foundations/algorithms-on-paper/trace-a-decision.md) — Evaluating a condition against the current inputs and choosing its outcome
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
