---
id: f13d8210-f6e8-521a-b8bc-923e1f62898c
slug: an-angle-from-two-sides
title: An angle from two sides
summary: When you know two sides of a right triangle and want an acute angle, run a ratio backward.
extractiveSummary: When you know two sides of a right triangle and want an acute angle, run a ratio backward.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - solving-right-triangles
tags:
- distilled-summary
- mathematics
- quarry-school
- solving-right-triangles
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/solving-right-triangles/a-side-from-an-angle-and-a-side
  - trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/solving-right-triangles/solving-a-whole-right-triangle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# An angle from two sides

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Solving right triangles on [Quarry School](https://quarry.school/courses/trigonometry/solving-right-triangles/an-angle-from-two-sides/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/solving-right-triangles/an-angle-from-two-sides.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When you know two sides of a right triangle and want an acute angle, run a ratio backward. If the side opposite θ is 5 and the hypotenuse is 13, then sin θ = [[5|13]], and the angle whose sine is [[5|13]] is θ = sin^{−1}([[5|13]]) ≈ 22.6°. The inverse keys sin^{−1}, cos^{−1} and tan^{−1} on a calculator do this. It is like working a recipe backward: you know how much flour was used and ask how many batches were made.

## Core Rule

In a right triangle with acute angle θ: θ = sin^{−1}([[opposite|hypotenuse]]) = cos^{−1}([[adjacent|hypotenuse]]) = tan^{−1}([[opposite|adjacent]]).

## Key Steps

1. Label the two known sides from the angle you want.
2. Pick the ratio that uses exactly those two sides.
3. Divide to get the ratio, then press the matching inverse key in degree mode.
4. Check that the angle is between 0° and 90°, then put it back into the ratio you used and compare with the ratio of the given sides, allowing for rounding.

## Watch Out

Pressing sin when you mean sin^{−1}. sin 0.55° ≈ 0.0096 is the sine of an angle of 0.55°; sin^{−1}(0.55) is the angle whose sine is 0.55, about 33.4°.

## Diagrams

![A right triangle with the angle θ, its opposite side 5, its adjacent side 12 and its hypotenuse 13, with the opposite side and hypotenuse highlighted.](./assets/diagrams/an-angle-from-two-sides-picture-1.svg)

## Connections

- **Interactive lesson:** [An angle from two sides on Quarry School](https://quarry.school/courses/trigonometry/solving-right-triangles/an-angle-from-two-sides/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/solving-right-triangles/an-angle-from-two-sides.md)
- **Previous in unit:** [A side from an angle and a side](./a-side-from-an-angle-and-a-side.md)
- **Next in unit:** [Solving a whole right triangle](./solving-a-whole-right-triangle.md)
- **Builds on:** [Inverse values on a calculator, and why one answer is not all the answers](../../trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers.md) — Finding the angle with the inverse keys
- **Comes back in:** [Solving a whole right triangle](../../trigonometry/solving-right-triangles/solving-a-whole-right-triangle.md) — Finding an angle from two sides by an inverse ratio
