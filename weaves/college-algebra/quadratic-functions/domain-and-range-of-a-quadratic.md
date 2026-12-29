---
id: ba1580c2-61f8-5da0-9f1d-dac546686563
slug: domain-and-range-of-a-quadratic
title: Domain and range of a quadratic
summary: '**The big picture:** You will find every allowed input and every possible output.'
extractiveSummary: '**The big picture:** You will find every allowed input and every possible output.'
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
  - college-algebra/quadratic-functions/from-general-form-to-vertex-form
  - college-algebra/quadratic-functions/the-vertex-form-f-x-a-x-h-2-k
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Domain and range of a quadratic

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Quadratic functions on [Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/domain-and-range-of-a-quadratic/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/domain-and-range-of-a-quadratic.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** You will find every allowed input and every possible output. The vertex height and opening determine the outputs of an unrestricted quadratic. Use the vertex methods from the last lessons. Next, apply these limits to problems about largest and smallest amounts.

## Core Rule

For a quadratic function with vertex (h, k), written as f(x) = a(x − h)² + k or as f(x) = ax² + bx + c, with a ≠ 0:

Domain: (−∞, ∞), every real number.

If a > 0 (the parabola opens up): the range is [k, ∞), and k is the **minimum value**.

If a < 0 (the parabola opens down): the range is (−∞, k], and k is the **maximum value**.

## Key Steps

1. Apply the unrestricted-domain rule to f(x) = −2x² + 12x − 5. No input restriction is given, and squaring, multiplying and adding allow every real input, so the domain is (−∞, ∞).
2. Use the earlier vertex shortcut h = [[−b|2a]]. Here a = −2 and b = 12, so h = [[−12|2 × (−2)]] = 3. This locates the input where the graph turns.
3. Use k = f(h) to find the turning height: k = f(3) = −2(3)² + 12(3) − 5 = 13. The vertex is (3, 13).
4. Apply the range rule for a < 0. Since a = −2, the graph opens down and every output is at most 13. Write y ≤ 13, or (−∞, 13], and name the maximum value as 13 at x = 3. If a were positive, the graph would open up, the range would be [k, ∞), and k would be the minimum value.
5. Check with vertex form: f(x) = −2(x − 3)² + 13. A square is never negative, so −2(x − 3)² is 0 or less, and the formula never exceeds 13. At x = 3 the square is 0, so 13 is reached. That verifies the bound and explains the closed bracket at 13.

## Watch Out

Wrong: start the range at h. Right: use the vertex height k and include it.

## Diagrams

![The graph of y = (x − 2)² − 3 for x from −3 to 7, with the vertex, the domain and the range marked.](./assets/diagrams/domain-and-range-of-a-quadratic-picture-1.svg)

## Connections

- **Interactive lesson:** [Domain and range of a quadratic on Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/domain-and-range-of-a-quadratic/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/domain-and-range-of-a-quadratic.md)
- **Previous in unit:** [From general form to vertex form](./from-general-form-to-vertex-form.md)
- **Next in unit:** [Largest and smallest values in a word problem](./largest-and-smallest-values-in-a-word-problem.md)
- **Builds on:** [From general form to vertex form](../../college-algebra/quadratic-functions/from-general-form-to-vertex-form.md) — Finding the vertex input from the general form
- **Builds on:** [The vertex form f(x) = a(x - h)^2 + k](../../college-algebra/quadratic-functions/the-vertex-form-f-x-a-x-h-2-k.md) — Using vertex form, where the square is never negative, to bound the outputs
- **Comes back in:** [Largest and smallest values in a word problem](../../college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem.md) — Using the vertex height as the largest or smallest output
