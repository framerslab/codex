---
id: 5f42c5e6-e61b-5042-8b8c-a4158518260a
slug: the-double-angle-formulas-from-the-sum-formulas
title: The double-angle formulas from the sum formulas
summary: Picture a Ferris wheel whose radius is 1.
extractiveSummary: Picture a Ferris wheel whose radius is 1.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - double-angle-and-half-angle-formulas
tags:
- distilled-summary
- double-angle-and-half-angle-formulas
- mathematics
- quarry-school
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas
  - trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each
  - trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant
  - trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The double-angle formulas from the sum formulas

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a Ferris wheel whose radius is 1. Turn through an angle t, starting at the right side and going up: your height above the hub is sin t, and your distance to the right of the hub is cos t. Now turn twice as far, through 2t. Are you twice as high? No. A quarter turn takes you to the top, height 1, but twice that, a half turn, brings you back level with the hub, height 0. So you cannot double the old answer. A **double-angle formula** gives the sine, cosine or tangent of 2t from the values at t. You already have the tool to build one: the sum formulas handle a + b, and 2t is t + t.

## Core Rule

For every angle t: sin 2t = 2 sin t cos t and cos 2t = cos² t − sin² t.

For every angle t whose tangent exists, with tan t ≠ 1 and tan t ≠ −1: tan 2t = [[2 tan t|1 − tan² t]].

## Key Steps

1. Say in plain words what is asked: "find sin 2t" means "find the sine of the angle twice as big as t", not "double the sine of t".
2. List what the formula needs, with signs: sin t and cos t for sin 2t and cos 2t; tan t for tan 2t, where tan t = [[sin t|cos t]].
3. Write the formula, then put each value in parentheses where its name was.
4. Work in order: squares first, then products, then the subtraction; for tan 2t, finish the top and the bottom before you divide.
5. Check a second way: (sin 2t)² + (cos 2t)² must be 1, and tan 2t must equal [[sin 2t|cos 2t]].

## Watch Out

Reading sin 2t as 2 sin t. The 2 sits inside the sine, on the angle, so it doubles the turn, not the answer, and doubling the turn does not double the height: sin 30° = [[1|2]], but sin 60° = [[√{3}|2]] ≈ 0.87 (rounded), not 1. To avoid it, say "sine of two t" out loud and reach for 2 sin t cos t, which needs the cosine too. The same goes for cos 2t and tan 2t.

## Diagrams

![An angle of 90° split into 45° and 45°.](./assets/diagrams/the-double-angle-formulas-from-the-sum-formulas-picture-1.svg)

## Connections

- **Interactive lesson:** [The double-angle formulas from the sum formulas on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas.md)
- **Next in unit:** [The three forms of cos 2t and when to use each](./the-three-forms-of-cos-2t-and-when-to-use-each.md)
- **Builds on:** [The cosine of a sum and the sine formulas](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas.md) — Putting t for both angles in the sine and cosine sum formulas
- **Builds on:** [The tangent of a sum or a difference](../../trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference.md) — Putting t for both angles in the tangent sum formula
- **Comes back in:** [The three forms of cos 2t and when to use each](../../trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each.md) — Starting from cos 2t = cos²t − sin²t
- **Comes back in:** [Finding sin 2t and cos 2t from one value and a quadrant](../../trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant.md) — Using sin 2t = 2 sin t cos t
- **Comes back in:** [Equations with a double angle](../../trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle.md) — Rewriting sin 2t in terms of t
