---
id: f79df338-2bfc-56f0-8728-a7be5465a388
slug: the-intercepts-and-what-the-discriminant-says
title: The intercepts and what the discriminant says
summary: '**The big picture:** You will find where a quadratic graph meets each axis.'
extractiveSummary: '**The big picture:** You will find where a quadratic graph meets each axis.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - quadratic-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quadratic-functions
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem
  - college-algebra/quadratic-functions/the-parabola-and-its-parts
  - college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The intercepts and what the discriminant says

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Quadratic functions on [Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** You will find where a quadratic graph meets each axis. The discriminant tells how many times the graph meets the x-axis before you solve. This adds intercepts to the vertex and limits used earlier. Together, these features prepare you to sketch and check a whole parabola.

## Core Rule

For f(x) = ax² + bx + c with a ≠ 0:

y-intercept: (0, c), because f(0) = c.

x-intercepts: the real solutions of ax² + bx + c = 0, which are x = [[−b ± √{b² − 4ac}|2a]], each written as a point (x, 0).

The discriminant D = b² − 4ac counts them: D > 0 gives two x-intercepts, D = 0 gives one (the vertex, sitting on the x-axis), D < 0 gives none.

## Key Steps

1. Match f(x) = x² − 2x − 8 to ax² + bx + c. Read a = 1, b = −2 and c = −8, keeping the signs because the discriminant and formula use those signed numbers.
2. Apply the y-intercept rule by setting x = 0: f(0) = −8. Write (0, −8), because every point on the y-axis has input zero.
3. Use D = b² − 4ac: D = (−2)² − 4(1)(−8) = 4 + 32 = 36. The discriminant rule predicts two x-intercepts because D > 0. If D were 0, the graph would touch the x-axis once, at the vertex. If D were negative, it would miss the x-axis, and the formula would give two complex roots using i.
4. Use the x-intercept rule by setting the output to zero: x² − 2x − 8 = 0. Apply the quadratic formula: x = [[−(−2) ± √{36}|2(1)]] = [[2 ± 6|2]].
5. Work both signs in the formula: (2 + 6) ÷ 2 = 4 and (2 − 6) ÷ 2 = −2. Write the intercepts as (4, 0) and (−2, 0), since points on the x-axis have output zero.

## Watch Out

Wrong: square a negative coefficient without parentheses. Right: b² squares the whole signed value; compute −4ac separately.

## Diagrams

![The graph of y = (x − 1)² − 4 for x from −3 to 5.](./assets/diagrams/the-intercepts-and-what-the-discriminant-says-picture-1.svg)

## Connections

- **Interactive lesson:** [The intercepts and what the discriminant says on Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says.md)
- **Previous in unit:** [Largest and smallest values in a word problem](./largest-and-smallest-values-in-a-word-problem.md)
- **Builds on:** [The parabola and its parts](../../college-algebra/quadratic-functions/the-parabola-and-its-parts.md) — Placing a single touching point at the vertex
- **Builds on:** [The number i and the square root of a negative number](../../college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number.md) — Writing complex roots with i when the discriminant is negative
- **Comes back in:** [Finding every zero, step by step](../../college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md) — Solving the quadratic quotient with the quadratic formula
