---
id: 19381646-b65c-5bdb-9661-f6032edd38e2
slug: fill-an-and-table
title: Fill an AND table
summary: Imagine a pottery studio pickup desk.
extractiveSummary: Imagine a pottery studio pickup desk.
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
  - computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/reason-with-true-and-false/fill-an-or-table
  - computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table
  - discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Fill an AND table

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Reason with true and false on [Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/fill-an-and-table/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/fill-an-and-table.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine a pottery studio pickup desk. The clerk hands over a piece only when the visitor has the receipt and their name matches the name on the tag. Each thing the clerk checks is a condition. Call the conditions A (receipt present) and B (name matches).

## Core Rule

A AND B gives `true` only when A and B are both `true`. If either input is `false`, the result is `false`.

## Key Steps

1. Draw three columns. Label them A (receipt present), B (name matches) and A AND B (result). Make four rows beneath the labels.
2. From top to bottom, write `false/false`, `false/true`, `true/false`, `true/true`. In each pair, put the first value under A and the second under B. Use only `true` and `false` for the inputs. Leave the four result spaces blank.
3. Start at the top and work down. Tick each input that is `true`. Write `true` in the result column if the row has two ticks. Write `false` if it has fewer.
4. Stop when every row has a result.

## Watch Out

Suppose a visitor has a receipt and gives a name that differs from the tag. Only A gets a tick. That row gives `false`, so the piece stays at the desk.

## Diagrams

![Receipt and Name list the pairs false/false, false/true, true/false and true/true. AND gives false, false, false and true, in that order. The last row is marked.](./assets/diagrams/fill-an-and-table-picture-1.svg)

## Connections

- **Interactive lesson:** [Fill an AND table on Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/fill-an-and-table/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/fill-an-and-table.md)
- **Previous in unit:** [Read a two-state predicate](./read-a-two-state-predicate.md)
- **Next in unit:** [Fill an OR table](./fill-an-or-table.md)
- **Builds on:** [Read a two-state predicate](../../computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate.md) — Evaluating conditions as true or false for particular inputs
- **Comes back in:** [Read a gate's truth table](../../computer-science-foundations/logic-gates-and-an-adder/read-a-gates-truth-table.md) — AND of two true-or-false values, true only when both are true
- **Comes back in:** [Propositional logic and truth tables](../../discrete-mathematics/propositional-and-predicate-logic/propositional-logic-and-truth-tables.md) — Building truth tables systematically for compound conjunctions, disjunctions, and implications
