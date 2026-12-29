---
id: 55d7c82d-a374-5138-a9f5-7cbb2237c1db
slug: equations-a-calculator-finishes
title: Equations a calculator finishes
summary: Some trigonometric equations, like sin t = 0.4, do not land on a special angle, so no triangle
  or unit circle point you know gives the answer.
extractiveSummary: Some trigonometric equations, like sin t = 0.4, do not land on a special angle, so
  no triangle or unit circle point you know gives the answer.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - trigonometric-equations
tags:
- distilled-summary
- mathematics
- quarry-school
- trigonometric-equations
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/trigonometric-equations/rewriting-with-an-identity-first
  - trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  - trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Equations a calculator finishes

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric equations on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/equations-a-calculator-finishes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/equations-a-calculator-finishes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Some trigonometric equations, like sin t = 0.4, do not land on a special angle, so no triangle or unit circle point you know gives the answer. A calculator helps, but it behaves like the operator of a Ferris wheel. Ask when your seat will be at a certain height, and the operator names one moment: the one on the way up. Your seat passes that same height again on the way down, and nobody mentions it. You work that moment out from the shape of the ride. In the same way, the calculator's inverse key hands you one angle, and the unit circle shows you where the second one hides. Last, you round the decimals once, at the very end.

## Core Rule

To find each solution on one turn [0, 2π) of sin t = c, cos t = c or tan t = c when c is not a special value (and −1 <= c <= 1 for sine and cosine): in radian mode, the inverse key gives α = arcsin c, arccos c or arctan c. The second solution is π − α for sine, 2π − α for cosine and α + π for tangent. Add 2π to any negative answer. Round only at the end, usually to four decimal places, and write ≈.

## Key Steps

1. Get the trig function alone: sin t = c, cos t = c or tan t = c.
2. Look at c. A special value is solved exactly, with no calculator. For sine or cosine, a c above 1 or below −1 means no solution: stop.
3. Put the calculator in radian mode.
4. Press the inverse key (sin^{−1}, cos^{−1} or tan^{−1}) on c. Call the result α and keep every digit.
5. Find the second solution: π − α for sine, 2π − α for cosine, α + π for tangent.

## Watch Out

Stopping at the calculator's answer. The inverse key shows one angle, but sin t = 0.4 has two on one turn. After every key press, ask which other quadrant shares the sign, and find the second angle with π − α, 2π − α or α + π.

## Diagrams

![The graph of y = sin x for x from 0 to 2π.](./assets/diagrams/equations-a-calculator-finishes-picture-1.svg)

## Connections

- **Interactive lesson:** [Equations a calculator finishes on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/equations-a-calculator-finishes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/equations-a-calculator-finishes.md)
- **Previous in unit:** [Rewriting with an identity first](./rewriting-with-an-identity-first.md)
- **Next in unit:** [Checking for extra solutions after squaring](./checking-for-extra-solutions-after-squaring.md)
- **Builds on:** [Inverse values on a calculator, and why one answer is not all the answers](../../trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers.md) — Knowing an inverse key shows only one angle
- **Builds on:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Using the inverse sine's range on the right half of the circle
- **Builds on:** [Solving sin t = c, cos t = c and tan t = c on one turn](../../trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn.md) — Finding the second angle in the other quadrant
