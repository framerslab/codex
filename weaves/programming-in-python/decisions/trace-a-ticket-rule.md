---
id: 46fcad05-9cae-55b2-97f7-d9cf08a76a92
slug: trace-a-ticket-rule
title: Trace a ticket rule
summary: Imagine a museum that prints its ticket rule on a board.
extractiveSummary: Imagine a museum that prints its ticket rule on a board.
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
  - programming-in-python/decisions/combine-two-conditions
  - programming-in-python/decisions/handle-a-boundary-value
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Trace a ticket rule

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Decisions on [Quarry School](https://quarry.school/courses/programming-in-python/decisions/trace-a-ticket-rule/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/trace-a-ticket-rule.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine a museum that prints its ticket rule on a board. The rule is invented for this lesson, and the museum program below follows it. Children under `5` enter free. Visitors under `16` pay `6` coins. Everyone else pays `10` coins. Members get `2` coins off any ticket that is not free. A clerk who reads the board for a member aged `16` goes down it line by line and lands on `8` coins. Python reads the program the same way, one condition after another.

## Core Rule

A block may hold another `if` statement. The inner statement's blocks are indented one level further, by four more spaces in this course. Python reaches the inner `if` only when the block that holds it runs. Each `else` or `elif` belongs to the `if` whose line starts at the same depth.

## Key Steps

1. Write the inputs for one test case at the top of a sheet, with the output you expect from the rule in words.
2. Go down the program one line at a time. At an assignment, record the new value of the name.
3. At an `if` or `elif` line, work out the condition with the current values and write True or False beside it.
4. If it is True, move into the block beneath it. If it is False, skip every line indented further than that line and continue at the next line that is indented the same amount or less.
5. After one block of an `if` statement has run, skip its remaining `elif` and `else` branches.

## Watch Out

Moving a line sideways can change which decision it belongs to, and Python accepts both versions. Suppose the whole `if member:` statement is moved four spaces to the left, so that its first line starts at the margin. It no longer sits inside the outer `else` block, so Python reaches the test for every visitor, and every member gets the discount. A member aged 3 then gets 0 - 2, and the program displays `Ticket: -2 coins`. Trace one case for each branch after you change any indentation.

A second slip is tracing only the case you had in mind when you wrote the code. The case you traced proves nothing about a visitor who takes a different branch. Check the list of test cases against the blocks, and add a case for any block that no test reaches.

## Connections

- **Interactive lesson:** [Trace a ticket rule on Quarry School](https://quarry.school/courses/programming-in-python/decisions/trace-a-ticket-rule/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/trace-a-ticket-rule.md)
- **Previous in unit:** [Combine two conditions](./combine-two-conditions.md)
- **Builds on:** [Handle a boundary value](../../programming-in-python/decisions/handle-a-boundary-value.md) — Checking which ticket price applies when a strict comparison excludes the age cutoff
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
