---
id: 62e9bed6-2d5e-5473-b737-367ccead94a4
slug: the-inverse-sine
title: The inverse sine
summary: Sine takes an angle and gives back a height.
extractiveSummary: Sine takes an angle and gives back a height.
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
  - trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse
  - college-algebra/inverse-functions/domain-and-range-trade-places
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/the-inverse-cosine
  - trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant
  - trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions
  - trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle
  - trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers
  - trigonometry/trigonometric-equations/equations-a-calculator-finishes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# The inverse sine

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/the-inverse-sine/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/the-inverse-sine.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Sine takes an angle and gives back a height. Picture a Ferris wheel with radius 1. Your seat starts level with the hub, on the right. Turn the wheel through an angle, and sine tells you your height: above the hub is positive, below is negative. The inverse sine asks the reverse question: your seat is at height [[1|2]], so how far did the wheel turn? The catch: every lap passes that height twice, once rising and once falling. So everyone agrees to use only the right side, from straight down to straight up, counting a downward turn as negative. There, each height from −1 to 1 shows up exactly once. That one angle is the answer, called the principal value.

## Core Rule

y = arcsin x, also written y = sin^{−1} x, means sin y = x and −[[π|2]] ≤ y ≤ [[π|2]].

Domain: [−1, 1]. Range: [−[[π|2]], [[π|2]]], which is −90° to 90°.

## Key Steps

1. Turn the question into a sine question: y = arcsin x asks for the angle y from −[[π|2]] to [[π|2]] with sin y = x. The input x is a height; the answer y is an angle.
2. Check the input: if x is below −1 or above 1, stop. arcsin x is undefined.
3. Find the point on the right half of the unit circle whose height is x. Its angle is the answer: positive above the x-axis, negative below, 0 on it. The strategy below does this for the special heights.
4. Check the answer: it lies between −[[π|2]] and [[π|2]], and its sine gives back x.

## Watch Out

Answering with an angle outside the range. For arcsin(−[[1|2]]) it is tempting to write [[7π|6]] or [[11π|6]]: both have sine −[[1|2]], but neither lies between −[[π|2]] and [[π|2]]. The inverse sine answers only with angles from −90° to 90°, so a negative input always gets a negative angle, here −[[π|6]]. Before you write any arcsin answer, check that it lies in that stretch.

## Diagrams

![The unit circle with the point π/6 at 30° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/the-inverse-sine-picture-1.svg)

## Connections

- **Interactive lesson:** [The inverse sine on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/the-inverse-sine/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/the-inverse-sine.md)
- **Previous in unit:** [Why a trig function needs its domain cut before it can have an inverse](./why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md)
- **Next in unit:** [The inverse cosine](./the-inverse-cosine.md)
- **Builds on:** [Why a trig function needs its domain cut before it can have an inverse](../../trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md) — Using sine on its restricted domain only
- **Builds on:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Trading domain and range between sine and its inverse
- **Comes back in:** [The inverse cosine](../../trigonometry/inverse-trigonometric-functions/the-inverse-cosine.md) — Comparing with the inverse sine's range, from −π/2 to π/2
- **Comes back in:** [Exact values by the sign and the quadrant](../../trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant.md) — Using the inverse sine's range on the right half of the circle
- **Comes back in:** [A function and its inverse undo each other, with conditions](../../trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions.md) — Reading arcsin x as the angle whose sine is x
- **Comes back in:** [Mixing the functions with a right triangle](../../trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle.md) — Taking the principal value of the inverse sine
- **Comes back in:** [Inverse values on a calculator, and why one answer is not all the answers](../../trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers.md) — Knowing the inverse keys give the principal value only
- **Comes back in:** [Equations a calculator finishes](../../trigonometry/trigonometric-equations/equations-a-calculator-finishes.md) — Using the inverse sine's range on the right half of the circle
