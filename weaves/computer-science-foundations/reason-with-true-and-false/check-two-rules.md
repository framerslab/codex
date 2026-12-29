---
id: 79ddf7ec-14f2-5391-bfa4-43ea92bb48f0
slug: check-two-rules
title: Check two rules against every input pair
summary: A resident reads two proposed rules for deciding whether there is no parcel at either door.
extractiveSummary: A resident reads two proposed rules for deciding whether there is no parcel at either
  door.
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
  - computer-science-foundations/reason-with-true-and-false/negate-a-condition
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample
  - computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Check two rules against every input pair

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Reason with true and false on [Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/check-two-rules/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/check-two-rules.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A resident reads two proposed rules for deciding whether there is no parcel at either door. The first says, “Both doors are empty.” The second says, “At least one door is empty.” Picture a parcel at the front door and an empty side door. The first rule says no and the second says yes.

## Core Rule

Compare the two final rule answers on the same row. If every row matches, the rules are equivalent. If any row differs, record that input pair as a counterexample.

## Key Steps

1. Write the four input pairs in order: `false/false`, `false/true`, `true/false`, `true/true`. The slash separates the two values. Leave the result and comparison cells blank.
2. In the first row, find `A OR B`. Flip that result and record it under `NOT (A OR B)`.
3. In the same row, flip `A` to get `NOT A` and flip `B` to get `NOT B`. Use `OR` on those two values to fill `(NOT A) OR (NOT B)`.
4. Compare the answers under `NOT (A OR B)` and `(NOT A) OR (NOT B)`. Mark the row `match` or `mismatch`.
5. Repeat the calculation and comparison for the remaining rows. Finish the fourth row even if you have already found a counterexample.

## Watch Out

Two matches can look like proof that the rules are equivalent. If you check only `false/false` and `true/true`, you miss the mixed rows, where one input is `true` and the other is `false`. Each mixed row makes the rules disagree.

## Diagrams

![For false/false, both rules give true. For false/true and true/false, Rule 1 gives false and Rule 2 gives true. Those two rows are marked. For true/true, both rules give false.](./assets/diagrams/check-two-rules-picture-1.svg)

## Connections

- **Interactive lesson:** [Check two rules against every input pair on Quarry School](https://quarry.school/courses/computer-science-foundations/reason-with-true-and-false/check-two-rules/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/reason-with-true-and-false/check-two-rules.md)
- **Previous in unit:** [Negate a condition](./negate-a-condition.md)
- **Builds on:** [Fill an OR table](../../computer-science-foundations/reason-with-true-and-false/fill-an-or-table.md) — Applying inclusive OR to the original inputs and the flipped inputs on each row
- **Builds on:** [Negate a condition](../../computer-science-foundations/reason-with-true-and-false/negate-a-condition.md) — Negating the observation that a door has a parcel
- **Comes back in:** [Check a procedure against a counterexample](../../computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample.md) — Using a disagreeing input as a counterexample to a general claim
- **Comes back in:** [Trace a circuit of two gates](../../computer-science-foundations/logic-gates-and-an-adder/trace-a-circuit-of-two-gates.md) — Using one input pair as a counterexample to show that two rules differ
