---
id: bf860317-9339-5ace-9acb-bb3f7ac8027a
slug: equations-with-a-multiple-of-the-angle
title: Equations with a multiple of the angle
summary: Picture two runners on a round track, starting side by side.
extractiveSummary: Picture two runners on a round track, starting side by side.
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
  - trigonometry/trigonometric-equations/writing-every-solution-with-the-period
  - trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-equations/equations-that-factor-like-a-quadratic
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Equations with a multiple of the angle

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric equations on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture two runners on a round track, starting side by side. While the slow runner does one lap, the fast runner, going twice as fast, does two. In sin 2t, the sine of 2 times t, the angle t is the slow runner and the doubled angle 2t is the fast one: while t goes once around the circle, from 0 to 2π, 2t goes around twice, from 0 to 4π. The fast runner passes each spot twice as often, so sin 2t = [[1|2]] has twice as many answers on one turn as sin t = [[1|2]]: four instead of two. The method follows the fast runner: find every value of 2t that works, on both laps, then divide each by 2.

## Core Rule

To solve a trigonometric equation such as sin(nt) = c, cos(nt) = c or tan(nt) = c for 0 <= t < 2π: the inside angle u = nt runs over 0 <= u < 2nπ, which is n full turns. Find every u on that stretch, then divide each one by n. For a positive whole number n, that gives n times as many solutions as the plain equation, such as sin t = c, has on one turn.

## Key Steps

1. Say what is asked: every solution on one turn, that is, every angle t with 0 <= t < 2π that makes the equation true.
2. Get the sine, cosine or tangent alone on one side, the way you would solve for x.
3. Give the inside angle, the angle the function acts on, a nickname: u = 2t (or u = 3t, and so on).
4. Stretch the interval: multiply both ends of 0 <= t < 2π by the number in front of t. For 2t that gives 0 <= u < 4π, two turns.
5. Solve for u on the first turn with the reference angle and the quadrant signs.

## Watch Out

Solving for 2t only on the usual one turn, 0 <= 2t < 2π, and then dividing by 2. That finds only the answers with t less than π and quietly loses the rest: for sin 2t = [[1|2]] it gives t = [[π|12]] and [[5π|12]] and misses [[13π|12]] and [[17π|12]]. Stretch the interval before you solve, 0 <= 2t < 4π, and do all the adding of 2π on 2t before you divide.

## Diagrams

![The graph of y = sin 2x for x from 0 to 2π, solid, beside y = sin x, dashed.](./assets/diagrams/equations-with-a-multiple-of-the-angle-picture-1.svg)

## Connections

- **Interactive lesson:** [Equations with a multiple of the angle on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle.md)
- **Previous in unit:** [Writing every solution with the period](./writing-every-solution-with-the-period.md)
- **Next in unit:** [Equations that factor like a quadratic](./equations-that-factor-like-a-quadratic.md)
- **Builds on:** [Writing every solution with the period](../../trigonometry/trigonometric-equations/writing-every-solution-with-the-period.md) — Repeating each solution after a full turn
- **Builds on:** [Solving sin t = c, cos t = c and tan t = c on one turn](../../trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn.md) — Finding every inside angle with the given value
