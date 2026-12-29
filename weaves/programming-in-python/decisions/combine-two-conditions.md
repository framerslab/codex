---
id: 395b12a3-c689-5018-8163-224c5bd5c075
slug: combine-two-conditions
title: Combine two conditions
summary: Here are two signs invented for this lesson.
extractiveSummary: Here are two signs invented for this lesson.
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
  - programming-in-python/decisions/handle-a-boundary-value
  - programming-in-python/decisions/ask-a-true-or-false-question
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/decisions/trace-a-ticket-rule
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Combine two conditions

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Decisions on [Quarry School](https://quarry.school/courses/programming-in-python/decisions/combine-two-conditions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/combine-two-conditions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Here are two signs invented for this lesson. A sign at a ride says that you may board if you are tall enough and you hold a ticket. Height alone is not enough, and a ticket alone is not enough. A café sign offers a free refill if you are a member or you arrive early. There, one of the two is enough.

## Core Rule

When A and B are each `True` or `False`: `A and B` is `True` only if both are `True`. `A or B` is `True` if at least one is `True`. `not A` is `True` if A is `False`, and `False` if A is `True`.

Without parentheses, comparisons group first, then `not`, then `and`, then `or`. Python works out the left side of `and` or `or` first, and works out the right side only when the left side has not settled the answer.

## Key Steps

1. Write the rule in words and underline each joining word: and, or, not.
2. Write each part as a complete condition. A part is a comparison with its own left side, operator and right side, such as `height >= 120`, or a name that already holds `True` or `False`, such as `has_ticket`.
3. Where the rule negates a part, write `not` in front of that part, such as `not has_coat`.
4. Join the parts with `and` where both must hold and with `or` where one is enough.
5. If the rule mixes `and` with `or`, put parentheses around the part the rule treats as one group, as in `(member or total > 50) and coupon`.

## Watch Out

Each side of `and` or `or` must be an expression that stands on its own. English lets you say "older than 12 and younger than 18". In Python, `< 18` is not an expression, so `age > 12 and < 18` stops with a SyntaxError. Write `age > 12 and age < 18`.

The slip that raises no error is `reply == "y" or "yes"`. Python reads it as `(reply == "y") or "yes"`. The right side is the text "yes" on its own, and Python counts any text that is not empty as true. The condition therefore passes for every reply. Write `reply == "y" or reply == "yes"`.

When `and` and `or` share a line, `and` groups more tightly. `member or total > 50 and coupon` means `member or (total > 50 and coupon)`. If you mean the other grouping, write the parentheses.

## Diagrams

![A truth table with one row for each pair of values of A and B. When A and B are both True, A and B is True and A or B is True. When A is True and B is False, A and B is False and A or B is True. When A is False and B is True, A and B is False and A or B is True. When both are False, A and B is False and A or B is False. The first and last rows are marked: A and B is True only in the first, and A or B is False only in the last.](./assets/diagrams/combine-two-conditions-picture-1.svg)

## Connections

- **Interactive lesson:** [Combine two conditions on Quarry School](https://quarry.school/courses/programming-in-python/decisions/combine-two-conditions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/decisions/combine-two-conditions.md)
- **Previous in unit:** [Handle a boundary value](./handle-a-boundary-value.md)
- **Next in unit:** [Trace a ticket rule](./trace-a-ticket-rule.md)
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — Writing `age > 12` and `age < 18` as complete comparisons
