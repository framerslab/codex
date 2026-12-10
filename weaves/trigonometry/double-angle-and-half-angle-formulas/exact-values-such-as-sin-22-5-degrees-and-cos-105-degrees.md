---
id: a6b78962-d621-587c-b62e-990eb0038737
slug: exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees
title: Exact values such as sin 22.5 degrees and cos 105 degrees
summary: Your table of special angles has 30°, 45°, 60° and their partners around the circle, like 135°
  and 210°, but it does not have 22.5° or 105°.
extractiveSummary: Your table of special angles has 30°, 45°, 60° and their partners around the circle,
  like 135° and 210°, but it does not have 22.5° or 105°.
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
  - trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Exact values such as sin 22.5 degrees and cos 105 degrees

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Your table of special angles has 30°, 45°, 60° and their partners around the circle, like 135° and 210°, but it does not have 22.5° or 105°. Here is the move: double them. Doubling 22.5° gives 45°, and doubling 105° gives 210°, and both of those are in the table. The half-angle formula takes the cosine of the double and gives back the sine or cosine of the half. It works like a friend giving directions who tells you the store is two blocks away but forgets to say which way. You find the way yourself by looking at where the half angle points on the circle. Left of the vertical axis means the cosine is negative. Below the horizontal axis means the sine is negative.

## Core Rule

For an angle θ whose double t = 2θ is a special angle:

sin θ = ±√{[[1 − cos t|2]]} and cos θ = ±√{[[1 + cos t|2]]}, with the sign that sin θ or cos θ has in the quadrant of θ itself, not of t.

## Key Steps

1. Double the angle you want, θ, to get t = 2θ. Check that t is a special angle, a multiple of 30° or 45°. If t is more than 360°, take away 360° only to look up its cosine.
2. Choose the sign from the quadrant of **θ itself**, not of t, and write it down before any arithmetic.
3. Look up cos t exactly: find the reference angle, take the value from the special triangle, and give it the sign of t's quadrant.
4. Put cos t into the form: sin θ uses √{[[1 − cos t|2]]} and cos θ uses √{[[1 + cos t|2]]}.
5. Simplify: write 1 as [[2|2]] and combine, divide by 2 by doubling the bottom to 4, then take √{4} = 2 out of the bottom. The top keeps its root, so the answer is a nested radical, a root with another root inside, such as [[√{2 − √{2}}|2]]. Put the sign in front.

## Watch Out

Taking the sign from the doubled angle instead of **the angle you want**. For cos 67.5°, the double, 135°, is in quadrant II, where cosine is negative, so a minus in front is tempting. But the question is about 67.5°, which is in quadrant I, where every value is positive: cos 67.5° = +[[√{2 − √{2}}|2]]. The negative cos 135° belongs inside the root, not in front. To avoid the mistake, sketch the angle you want before any arithmetic, decide its sign, and write that sign in front of the root right away.

## Connections

- **Interactive lesson:** [Exact values such as sin 22.5 degrees and cos 105 degrees on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees.md)
- **Previous in unit:** [The half-angle formulas and the sign of the answer](./the-half-angle-formulas-and-the-sign-of-the-answer.md)
- **Next in unit:** [Equations with a double angle](./equations-with-a-double-angle.md)
- **Builds on:** [The half-angle formulas and the sign of the answer](../../trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer.md) — Using the half-angle formula from the cosine of the double
