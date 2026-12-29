---
id: 99578acd-32bd-5a8c-a204-767e17498557
slug: exact-values-by-the-sign-and-the-quadrant
title: Exact values by the sign and the quadrant
summary: Finding an exact inverse value is like giving a taxi driver an address in two parts.
extractiveSummary: Finding an exact inverse value is like giving a taxi driver an address in two parts.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - inverse-trigonometric-functions
tags:
- distilled-summary
- inverse-trigonometric-functions
- mathematics
- quarry-school
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/inverse-trigonometric-functions/the-inverse-tangent
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  - trigonometry/inverse-trigonometric-functions/the-inverse-cosine
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions
  - trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Exact values by the sign and the quadrant

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Finding an exact inverse value is like giving a taxi driver an address in two parts. The first part says how far: the reference angle, the size of the turn, which you read off the special angles while ignoring any minus sign. The second part says which side of town: the quadrant. The sign of the input picks the side, but each inverse function drives only in its own neighborhood. The inverse sine and the inverse tangent stay on the right half of the circle, so a negative input sends them below the x-axis: a negative angle. The inverse cosine stays on the top half, so a negative input sends it to the left side: an angle past [[π|2]].

## Core Rule

Let r be the reference angle: the angle from 0 to [[π|2]] whose sine, cosine or tangent (the one being undone) equals the input without its minus sign. A zero or positive input gives r. A negative input gives −r for arcsin and arctan, and π − r for arccos. In symbols: arcsin(−x) = −arcsin x, arctan(−x) = −arctan x, arccos(−x) = π − arccos x. The result is the principal value: the one angle inside the range.

## Key Steps

1. Name the reference angle: cover any minus sign and find the special angle from 0 to [[π|2]] whose sine, cosine or tangent (the function you are undoing) equals what is left. Call it r. If the function is arcsin or arccos and what is left is more than 1, stop: there is no answer.
2. Read the sign of the input: zero, positive or negative.
3. Pick the quadrant the range allows: a zero or positive input stays in Quadrant I or on its edge, for all three functions. A negative input goes to Quadrant IV for arcsin and arctan, and to Quadrant II for arccos, except −1, which lands on an axis: straight down (−[[π|2]]) for arcsin, the left end (π) for arccos.
4. Write the angle: r for a zero or positive input, −r for a negative input to arcsin or arctan, π − r for a negative input to arccos. The axis cases come out of the same formulas: −[[π|2]] for arcsin(−1), π for arccos(−1).
5. Check: take the sine, cosine or tangent of your answer and see the input come back, sign included. Then confirm the answer is inside the range.

## Watch Out

The most common slip here is the right point with the wrong name. For arcsin(−[[√{2}|2]]) many people write [[7π|4]], because the unit circle they learned runs from 0 to 2π. The point is right, but [[7π|4]] is not between −[[π|2]] and [[π|2]], so it is not the principal value. Name the same point by turning clockwise: −[[π|4]]. And [[5π|4]], in Quadrant III, is never an answer. Before you write any inverse value, hold it up against the range.

## Diagrams

![Sine is negative in Quadrants III and IV, cosine in II and III, tangent in II and IV. Each range keeps exactly one of its function's negative quadrants: IV for sine and tangent, II for cosine.](./assets/diagrams/exact-values-by-the-sign-and-the-quadrant-picture-1.svg)

## Connections

- **Interactive lesson:** [Exact values by the sign and the quadrant on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant.md)
- **Previous in unit:** [The inverse tangent](./the-inverse-tangent.md)
- **Next in unit:** [A function and its inverse undo each other, with conditions](./a-function-and-its-inverse-undo-each-other-with-conditions.md)
- **Builds on:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Using the inverse sine's range on the right half of the circle
- **Builds on:** [The inverse cosine](../../trigonometry/inverse-trigonometric-functions/the-inverse-cosine.md) — Using the inverse cosine's range on the top half
- **Comes back in:** [Mixing the functions with a right triangle](../../trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle.md) — Choosing the angle's quadrant from the input's sign
