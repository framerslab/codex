---
id: 9dd5c6cc-8a75-5c88-be54-6c89024fda7b
slug: negate-a-condition
title: Negate a condition
summary: Imagine a shop sign that always shows exactly one of its two faces, OPEN or CLOSED.
extractiveSummary: Imagine a shop sign that always shows exactly one of its two faces, OPEN or CLOSED.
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
  prerequisites: &id001
  - computer-science-foundations/reason-with-true-and-false/fill-an-or-table
  - computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - computer-science-foundations/reason-with-true-and-false/check-two-rules
  - computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Negate a condition

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Reason with true and false on [Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/negate-a-condition/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/negate-a-condition.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine a shop sign that always shows exactly one of its two faces, OPEN or CLOSED. At noon it shows CLOSED. Keep that moment fixed as you work.

## Core Rule

The input to NOT is the known value you start with, here the value of A. In this paper model it can be either of the two Boolean values, false or true. Write those values in lowercase and use uppercase NOT to show that you’re reversing a value. The output is the value you get from the rule. For false, write true. For true, write false.

## Key Steps

1. Draw a table on paper with rows for CLOSED and OPEN. Add columns for A and NOT A and leave their cells blank.
2. Start with CLOSED. Check whether that row’s face shows OPEN to fill in A. Then use NOT to write the other value beside it.
3. Repeat that process for OPEN. Once both rows have a NOT A value, stop filling the table.
4. Check by using each value in the NOT A column as the input to the rule one more time. From top to bottom, true gives false and false gives true. Compare false, then true, with the original A column. Both rows match.

## Watch Out

Leave the sign alone and work with the value on your paper. Turning the sign would give you a different observation. If the face is covered, stop before writing either value. Find out which face was showing at noon before you choose a row.

## Connections

- **Interactive lesson:** [Negate a condition on Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/negate-a-condition/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/negate-a-condition.md)
- **Previous in unit:** [Fill an OR table](./fill-an-or-table.md)
- **Next in unit:** [Check two rules against every input pair](./check-two-rules.md)
- **Builds on:** [Read a two-state predicate](../../computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate.md) — Reading a predicate's known truth value
- **Comes back in:** [Check two rules against every input pair](../../computer-science-foundations/reason-with-true-and-false/check-two-rules.md) — Negating the observation that a door has a parcel
- **Comes back in:** [Read a gate's truth table](../../computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md) — NOT turning true into false and false into true
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
