---
id: 080ac851-b8c7-52d7-a22b-5f1cd73e7840
slug: choose-a-branch
title: Choose a branch
summary: A footpath reaches a garden gate with a notice.
extractiveSummary: A footpath reaches a garden gate with a notice.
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
  - programming-in-python/decisions/ask-a-true-or-false-question
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/decisions/handle-a-boundary-value
  - programming-in-python/organize-a-small-program/trace-the-programs-entry-point
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Choose a branch

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Decisions on [Quarry School](https://quarry.school/courses/programming-in-python/decisions/choose-a-branch/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/choose-a-branch.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A footpath reaches a garden gate with a notice. If the gate is open, the notice says, cut through the garden. Otherwise, walk around the wall. You take one route, never both. Past the garden the two routes join and you carry on.

## Core Rule

Write `if`, a condition and a colon. Indent the block beneath it, by four spaces in this course. Python runs the block only when the condition is true. An optional `else:` line, lined up with the `if`, has its own indented block, which runs only when the condition is false. Lines after the whole statement, back at the left margin, run in both cases.

## Key Steps

1. Write the decision as two sentences, the first starting with if and the second with otherwise. The baggage rule invented for this lesson reads: if the bag is over the weight limit, charge a fee. Otherwise, charge nothing.
2. Turn the first sentence into an `if` line. Write `if`, then the condition, then a colon: `if weight > 23:`.
3. On the next lines, indented by four spaces, write what happens when the condition is True.
4. If something different happens otherwise, write `else:` lined up with `if`, and indent its lines by four spaces too.
5. Return to the left margin for the lines that run in both cases.

## Watch Out

A line with the wrong indentation can still be a legal program. Take an `if` statement that has no `else`, and suppose its block should display two lines. Leave the second at the margin and Python reports no error. It treats that line as the first line after the `if` statement and runs it whatever the condition gave. Check the left edge of every line when a program does more than you expected.

When an `else:` follows, the same slip stops the program. A line at the margin ends the `if` statement, so the `else:` below it has no `if` to belong to, and Python reports a SyntaxError before any line runs.

A missing colon is caught before the program starts. `if weight > 23` with no colon stops with a SyntaxError before any line runs, and the message marks the place in that line where Python found the problem.

Keep to four spaces for each level, and do not mix tabs with spaces. Start every statement of one block at the same depth. The blocks of statements nested inside it are indented further. A line whose depth fits no block stops the program with an IndentationError.

## Diagrams

![A table for the bag program with a column for the run where weight is 30 and a column for the run where weight is 18. On the if line the condition is True when weight is 30 and False when weight is 18. The if block runs in the first run and is skipped in the second. The else block is skipped in the first run and runs in the second. The last line runs in both.](./assets/diagrams/choose-a-branch-picture-1.svg)

## Connections

- **Interactive lesson:** [Choose a branch on Quarry School](https://quarry.school/courses/programming-in-python/decisions/choose-a-branch/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/choose-a-branch.md)
- **Previous in unit:** [Ask a true-or-false question](./ask-a-true-or-false-question.md)
- **Next in unit:** [Handle a boundary value](./handle-a-boundary-value.md)
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — Evaluating `weight > 23` as `True` or `False`
- **Comes back in:** [Handle a boundary value](../../programming-in-python/decisions/handle-a-boundary-value.md) — Using `else` for the price when the earlier conditions are false
- **Comes back in:** [Trace the program's entry point](../../programming-in-python/organize-a-small-program/trace-the-programs-entry-point.md) — An if test that runs its block only when the condition is true
