---
id: 539f9187-451b-5f96-993c-69290ef93187
slug: fill-an-or-table
title: Fill an OR table
summary: Imagine an apartment resident who can report a broken light by phone, by email, or by both.
extractiveSummary: Imagine an apartment resident who can report a broken light by phone, by email, or
  by both.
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
  - computer-science-foundations/reason-with-true-and-false/fill-an-and-table
  - computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - computer-science-foundations/reason-with-true-and-false/negate-a-condition
  - computer-science-foundations/reason-with-true-and-false/check-two-rules
  - computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-26'
---

# Fill an OR table

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Reason with true and false on [Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/fill-an-or-table/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/fill-an-or-table.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine an apartment resident who can report a broken light by phone, by email, or by both. In this example, any of those choices counts as a report.

## Core Rule

For two Boolean inputs, **A OR B** gives true if at least one input is true. It gives false if both are false.

Assume both input values are known and refer to the same light. The paper model answers whether the resident made a report. Delivery, reading the report, and repairing the light are outside the model.

## Key Steps

1. Draw the table on paper with A on the left, B in the middle, and Reported on the right.
2. Write the input pairs from top to bottom. Write false and false, false and true, true and false, then true and true. Start with all four Reported spaces blank.
3. Start at the top. Read A first. If A is true, write true in Reported. If A is false, read B and copy it into Reported.
4. Move down one row at a time. Stop when every Reported space has a value.

## Watch Out

Suppose the resident phones and then emails. Does the email cancel the phone report? The phone report still counts after the email, so keep Reported true in the marked last row, where both inputs are true.

## Connections

- **Interactive lesson:** [Fill an OR table on Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/fill-an-or-table/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/fill-an-or-table.md)
- **Previous in unit:** [Fill an AND table](./fill-an-and-table.md)
- **Next in unit:** [Negate a condition](./negate-a-condition.md)
- **Builds on:** [Read a two-state predicate](../../computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate.md) — Giving each observation a Boolean value
- **Comes back in:** [Check two rules against every input pair](../../computer-science-foundations/reason-with-true-and-false/check-two-rules.md) — Applying inclusive OR to the original inputs and the flipped inputs on each row
- **Comes back in:** [Read a gate's truth table](../../computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md) — Inclusive OR, true when at least one value is true
- **Take alongside:** [Programming in Python](../../programming-in-python/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
