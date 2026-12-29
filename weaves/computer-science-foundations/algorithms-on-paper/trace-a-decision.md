---
id: 7472f60b-621e-5cd4-86fe-6baa04d72fe1
slug: trace-a-decision
title: Trace a decision
summary: A library desk has a rule for late books, invented for this lesson.
extractiveSummary: A library desk has a rule for late books, invented for this lesson.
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
  - computer-science-foundations/algorithms-on-paper/write-an-unambiguous-instruction
  - computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate
  requires: *id001
  references: []
  seeAlso:
  - computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Trace a decision

> **Distilled Summary** — Part of [Computer Science Foundations](https://quarry.school/courses/computer-science-foundations/) → Algorithms on paper on [Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/trace-a-decision/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/trace-a-decision.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A library desk has a rule for late books, invented for this lesson. A book returned on time costs nothing. A book up to a week late costs a small fee, and a book more than a week late costs a larger one. The clerk asks one question at a time and acts on the answer.

## Core Rule

At a selection step, work out the condition with the current values each time the step is reached. If it is true, carry out the action the step gives for true. If it is false, carry out the step's otherwise action when it has one. After either, follow any instruction about where to go next, and continue with the next step in order when there is none. The condition decides which action is carried out.

## Key Steps

1. Draw a table with a column for the step, a column for the condition with its values filled in and a column for what the procedure holds after the step.
2. Write the input above the table.
3. Carry out the steps in order. At a selection step, copy the condition with the real values in place of the names.
4. Write true or false beside the condition. If it is true, do the action the step gives for true. If it is false, do the step's otherwise action when it has one. After either, follow any instruction about where to go next, and move to the next step in order when there is none.
5. Stop at the step that says stop. The output is what that step announces.

## Watch Out

Do not skip a step because the answer seems clear. Carry out every step the procedure reaches, including the ones whose condition is false.

The opposite slip is carrying out an action whose condition was false, or going on to step 3 after step 2 has said go to step 5. For `0` days late that slip announces `1` coin where the rule gives `0`. Sequencing means carrying out the steps in the order the procedure gives them. Follow each jump as written.

## Diagrams

![A table of four inputs to the late-fee procedure. For 0 days late the condition in step 2 is true and the fee is 0. For 3 days late the condition in step 3 is the first true one and the fee is 1. For 7 days late the condition in step 3 is again the first true one and the fee is 1. For 8 days late neither condition is true and the fee is 3. The rows for 7 and 8 are marked.](./assets/diagrams/trace-a-decision-picture-1.svg)

## Connections

- **Interactive lesson:** [Trace a decision on Quarry School](https://quarry.school/courses/computer-science-foundations/algorithms-on-paper/trace-a-decision/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/computer-science-foundations/algorithms-on-paper/trace-a-decision.md)
- **Previous in unit:** [Write an unambiguous instruction](./write-an-unambiguous-instruction.md)
- **Next in unit:** [Explain when a repetition ends](./explain-when-a-repetition-ends.md)
- **Builds on:** [Read a two-state predicate](../../computer-science-foundations/reason-with-true-and-false/read-a-two-state-predicate.md) — Evaluating a condition against the current inputs and choosing its outcome
- **Comes back in:** [Explain when a repetition ends](../../computer-science-foundations/algorithms-on-paper/explain-when-a-repetition-ends.md) — Checking a condition again after a value changes
