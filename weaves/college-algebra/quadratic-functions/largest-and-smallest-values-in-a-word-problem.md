---
id: 85f7a26f-b528-5575-bb31-3193370fa954
slug: largest-and-smallest-values-in-a-word-problem
title: Largest and smallest values in a word problem
summary: '**The big picture:** You will find the largest or smallest amount in a situation.'
extractiveSummary: '**The big picture:** You will find the largest or smallest amount in a situation.'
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
  - college-algebra/quadratic-functions/domain-and-range-of-a-quadratic
  - college-algebra/quadratic-functions/from-general-form-to-vertex-form
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Largest and smallest values in a word problem

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Quadratic functions on [Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** You will find the largest or smallest amount in a situation. Build a quadratic model, then check that its vertex input is allowed. This applies the output limits from the last lesson. Next, find where a quadratic graph meets the axes.

## Core Rule

For f(x) = ax² + bx + c, the vertex is at x = [[−b|2a]]. If a < 0, the parabola opens down and f has a **maximum value**, f([[−b|2a]]). If a > 0, the parabola opens up and f has a **minimum value**, f([[−b|2a]]). The two models used most: area of a rectangle = width × length, and revenue = price × number sold.

## Key Steps

1. Use the fence constraint to name the input. Let w be each width of the dog run. The three fenced sides total 48 feet, so the remaining length is 48 − 2w. Both dimensions must be positive: 0 < w < 24.
2. Use the rectangle area rule, width × length: A(w) = w(48 − 2w). Distribute to get −2w² + 48w, so a = −2 and b = 48 for the vertex rule.
3. Apply the opening rule. Since a = −2 is negative, the vertex gives a maximum, which is the largest area the question asks for.
4. Use the vertex input rule: w = [[−b|2a]] = [[−48|2 × (−2)]] = 12. Check the constraint 0 < 12 < 24; this width is allowed.
5. Use the length constraint again: 48 − 2(12) = 24 feet. Use the area rule: 12 × 24 = 288 square feet. State both dimensions and the area, because the input and the output answer different parts of the question.

## Watch Out

Wrong: report only the vertex input. Right: give the requested dimensions or price and the largest or smallest amount, with units.

## Diagrams

![The graph of y = −2(x − 12)² + 288 for x from 0 to 24, with the vertex marked.](./assets/diagrams/largest-and-smallest-values-in-a-word-problem-picture-1.svg)

## Connections

- **Interactive lesson:** [Largest and smallest values in a word problem on Quarry School](https://quarry.school/courses/college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/quadratic-functions/largest-and-smallest-values-in-a-word-problem.md)
- **Previous in unit:** [Domain and range of a quadratic](./domain-and-range-of-a-quadratic.md)
- **Next in unit:** [The intercepts and what the discriminant says](./the-intercepts-and-what-the-discriminant-says.md)
- **Builds on:** [Domain and range of a quadratic](../../college-algebra/quadratic-functions/domain-and-range-of-a-quadratic.md) — Using the vertex height as the largest or smallest output
- **Builds on:** [From general form to vertex form](../../college-algebra/quadratic-functions/from-general-form-to-vertex-form.md) — Finding the vertex input as −b over 2a
