---
id: 3ae152cf-76d5-556b-a526-1ea6e1d07789
slug: explain-when-a-repetition-ends
title: Explain when a repetition ends
summary: 'A cashier counting a drawer of coins repeats one small action: take a coin and add it to the
  count.'
extractiveSummary: 'A cashier counting a drawer of coins repeats one small action: take a coin and add
  it to the count.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - computer-science-foundations
  - algorithms-on-paper
tags:
- algorithms-on-paper
- computer-science-foundations
- computing
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - computer-science-foundations/algorithms-on-paper/trace-a-decision
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/algorithms-on-paper/check-a-procedure-against-a-counterexample
  - computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys
  - computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Explain when a repetition ends

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Algorithms on paper on [Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A cashier counting a drawer of coins repeats one small action: take a coin and add it to the count. Nobody tells the cashier how many times to do it. The drawer does. When it is empty, the counting ends.

## Core Rule

A loop repeats its steps until its stopping condition is met. If the stopping condition can never be met, the loop never ends. To explain why a loop ends, name its stopping condition and the step in each pass that moves toward it.

## Key Steps

1. Find the steps that repeat, and mark the step that sends the reader back.
2. Find the stopping condition, which is the test that lets the reader leave the loop.
3. Find the step inside the loop that changes what the stopping condition tests. In the largest-card procedure, taking a card changes how many cards are left.
4. Check the direction of that change. In the largest-card procedure every pass leaves one card fewer in the row, so the row runs out.
5. Trace a small input and count the passes. For a row of three cards, step 3 is carried out twice.

## Watch Out

A loop can look finished on paper because the tracer stops when the answer seems clear. Trace until the stopping condition is met, and note the step at which the reader leaves the loop.

The serious slip is a stopping condition that the passes cannot reach. Take a procedure invented for this paragraph. It writes `1`, then repeats two steps: add `2` to the number, and stop if the number is `10`. The number goes `3`, `5`, `7`, `9`, `11` and on, and never equals `10`. The ending condition never becomes true, so the loop does not end. Compare the wording of the stopping condition with what each pass changes.

## Diagrams

![A table of row sizes and the number of comparisons the largest-card procedure makes in step 3. A row of 1 card needs 0 comparisons. A row of 2 cards needs 1. A row of 3 cards needs 2. A row of 10 cards needs 9. The last row is marked.](./assets/diagrams/explain-when-a-repetition-ends-picture-1.svg)

## Connections

- **Interactive lesson:** [Explain when a repetition ends on Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends.md)
- **Previous in unit:** [Trace a decision](./trace-a-decision.md)
- **Next in unit:** [Check a procedure against a counterexample](./check-a-procedure-against-a-counterexample.md)
- **Builds on:** [Trace a decision](../../computer-science-foundations/algorithms-on-paper/trace-a-decision.md) — Checking a condition again after a value changes
- **Comes back in:** [Trace a sort on repeated keys](../../computer-science-foundations/search-sort-and-cost/trace-a-sort-on-repeated-keys.md) — Checking the stopping condition of successive passes
- **Comes back in:** [Step through a conditional jump](../../computer-science-foundations/instructions-and-running-programs/step-through-a-conditional-jump.md) — A loop that repeats its steps until a stopping test is met
