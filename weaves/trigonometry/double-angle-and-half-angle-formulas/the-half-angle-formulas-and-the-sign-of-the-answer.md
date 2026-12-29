---
id: a11d07c1-436c-51da-a383-f9af1c0cf6f4
slug: the-half-angle-formulas-and-the-sign-of-the-answer
title: The half-angle formulas and the sign of the answer
summary: Picture a Ferris wheel.
extractiveSummary: Picture a Ferris wheel.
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
  - trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The half-angle formulas and the sign of the answer

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a Ferris wheel. Your seat turns through an angle t, and you know cos t: how far left or right of the hub the seat ended up. Now ask a new question: where was the seat halfway through that ride, at the angle [[t|2]]? A **half-angle formula** answers it. It takes cos t and gives the sine, cosine or tangent of [[t|2]]. There is one catch. The formula ends in a square root, and a square root reports a size, never a direction. It tells you how far the halfway seat was from the hub's height, but not whether it was above or below. To settle that, look at where the halfway seat was: the quadrant of [[t|2]], not of t.

## Core Rule

sin [[t|2]] = ±√{[[1 − cos t|2]]}; cos [[t|2]] = ±√{[[1 + cos t|2]]}; tan [[t|2]] = ±√{[[1 − cos t|1 + cos t]]} = [[sin t|1 + cos t]] = [[1 − cos t|sin t]]

In each ± form, keep the one sign the function has in the quadrant where [[t|2]] lies, not where t lies. The two tangent fractions carry their own sign, and each holds where its bottom is not 0.

## Key Steps

1. Get cos t. Every half-angle formula needs the cosine of the whole angle.
2. Divide the bounds on t by 2 to find where [[t|2]] lies, and read the sign there.
3. Put cos t into 1 − cos t (for sine) or 1 + cos t (for cosine), then divide by 2.
4. Take the square root of the top and the bottom, and rationalize if a root is left in the bottom.
5. Replace ± with the one sign from step 2.

## Watch Out

Taking the sign from the quadrant of t instead of [[t|2]]. With cos t = −[[7|25]] and π < t < [[3π|2]], t is in Quadrant III, where sine is negative, so it is tempting to write sin [[t|2]] = −[[4|5]]. But the formula gives the sine of [[t|2]], which lies between [[π|2]] and [[3π|4]], in Quadrant II, where sine is positive: sin [[t|2]] = [[4|5]]. Halve the bounds and name the quadrant of [[t|2]] before any arithmetic.

## Diagrams

![The unit circle with the point t/2 = 150° at 150° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/the-half-angle-formulas-and-the-sign-of-the-answer-picture-1.svg)

## Connections

- **Interactive lesson:** [The half-angle formulas and the sign of the answer on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer.md)
- **Previous in unit:** [The power-reducing formulas](./the-power-reducing-formulas.md)
- **Next in unit:** [Exact values such as sin 22.5 degrees and cos 105 degrees](./exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees.md)
- **Builds on:** [The power-reducing formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas.md) — Reading a power-reducing formula with t/2 in place of the angle
- **Comes back in:** [Exact values such as sin 22.5 degrees and cos 105 degrees](../../trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees.md) — Using the half-angle formula from the cosine of the double
