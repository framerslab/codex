---
id: 65bb0442-b7a3-5f08-91c3-3a1605c11432
slug: mixing-the-functions-with-a-right-triangle
title: Mixing the functions with a right triangle
summary: Picture a ladder 5 feet long leaning on a wall, its top 3 feet up.
extractiveSummary: Picture a ladder 5 feet long leaning on a wall, its top 3 feet up.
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
  - trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  - trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Mixing the functions with a right triangle

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a ladder 5 feet long leaning on a wall, its top 3 feet up. How far is its foot from the wall? You never need to measure the angle at the floor. Ladder, wall and floor make a right triangle, and the Pythagorean theorem gives the floor side: 4 feet. The expression cos(arcsin([[3|5]])) is the same question written in symbols. The inside, arcsin([[3|5]]), is an angle with no special name, but it describes its triangle: the side opposite it is 3 (the wall) and the slanted side is 5 (the ladder). The outside, cos, asks for a different ratio of that same triangle: floor over ladder, [[4|5]]. One more thing: a negative input moves the triangle into another quadrant, where one of its legs counts as negative.

## Core Rule

For an expression such as cos(arcsin a): let θ = arcsin a, the principal value; draw θ in the quadrant that its range and the sign of a allow; label two sides from a, with a minus sign on a leg that points left or down; find the third side from adj² + opp² = hyp²; then read sin θ = [[opp|hyp]], cos θ = [[adj|hyp]] or tan θ = [[opp|adj]]. When θ lands on an axis (a = 0, or a = 1 or −1 for arcsin and arccos) there is no triangle: read the value from the point on the unit circle, for example cos(arcsin 1) = cos [[π|2]] = 0. For a letter: cos(arcsin x) = √{1 − x²}, for −1 ≤ x ≤ 1.

## Key Steps

1. Say it in words and name the inside angle: cos(arcsin([[3|5]])) is the cosine of θ, where θ = arcsin([[3|5]]), so sin θ = [[3|5]].
2. Pick θ's quadrant from the table: a positive input gives Quadrant I; a negative input gives Quadrant IV for the inverse sine and the inverse tangent, and Quadrant II for the inverse cosine. An input of 0, 1 or −1 to the inverse sine or inverse cosine, or 0 to the inverse tangent, puts the angle on an axis: read those from the unit circle.
3. Draw θ from the positive x-axis into that quadrant, and drop a line from the end of its slanted side to the x-axis. The right triangle this makes has the reference angle at the origin; giving its legs signs turns its ratios into the values for θ itself.
4. Label the two sides the input gives: a sine gives [[opp|hyp]], a cosine gives [[adj|hyp]], a tangent gives [[opp|adj]]. A leg that points left or down is negative; the hypotenuse is always positive.
5. Find the third side with adj² + opp² = hyp²: take the positive square root, then give a leg the sign of the direction it points.

## Watch Out

Drawing every triangle in Quadrant I. A negative input moves the inside angle: to Quadrant IV for the inverse sine and the inverse tangent, to Quadrant II for the inverse cosine, and one leg turns negative. An input of −1 to the inverse sine or cosine puts the angle on an axis instead, where no triangle forms; read that answer from the unit circle. Skip this and you get the right size with the wrong sign: [[12|5]] instead of −[[12|5]] for tan(arccos(−[[5|13]])). Decide the quadrant before you draw anything.

## Diagrams

![A right triangle with the angle θ, its opposite side 3, its adjacent side ? and its hypotenuse 5, with the opposite side and hypotenuse highlighted.](./assets/diagrams/mixing-the-functions-with-a-right-triangle-picture-1.svg)

## Connections

- **Interactive lesson:** [Mixing the functions with a right triangle on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle.md)
- **Previous in unit:** [A function and its inverse undo each other, with conditions](./a-function-and-its-inverse-undo-each-other-with-conditions.md)
- **Next in unit:** [Inverse values on a calculator, and why one answer is not all the answers](./inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers.md)
- **Builds on:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Taking the principal value of the inverse sine
- **Builds on:** [Exact values by the sign and the quadrant](../../trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant.md) — Choosing the angle's quadrant from the input's sign
