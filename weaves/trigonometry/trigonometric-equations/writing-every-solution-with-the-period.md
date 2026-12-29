---
id: 143c4282-4ff5-50bf-8ce4-f4c1ed1259fc
slug: writing-every-solution-with-the-period
title: Writing every solution with the period
summary: Picture a Ferris wheel that takes 10 minutes to go around once.
extractiveSummary: Picture a Ferris wheel that takes 10 minutes to go around once.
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
  - trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Writing every solution with the period

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric equations on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/writing-every-solution-with-the-period/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/writing-every-solution-with-the-period.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a Ferris wheel that takes 10 minutes to go around once. Your seat is at the top at minute 2. When else is it at the top? At minutes 12, 22 and 32, and also at minute −8, before you started watching. Nobody lists them all. You say: 2, plus or minus any whole number of 10s. A trigonometric equation works the same way. The point on the unit circle comes back to the same spot after every full turn, 2π. So once you know each solution on one turn, every other solution is one of them plus or minus a whole number of full turns. Writing them all that way is the **general solution**. Tangent is special: it repeats after only half a turn.

## Core Rule

If t = a solves sin t = c or cos t = c, so does t = a + 2kπ for every integer k; if t = a solves tan t = c, so does t = a + kπ. The general solution: each solution on one turn + 2kπ for sine and cosine, the one solution in [0, π) + kπ for tangent, where k is any integer.

## Key Steps

1. Find every solution on one turn, [0, 2π), with the reference angle and quadrant method from the lesson before.
2. Sine or cosine: write each one-turn answer + 2kπ. Each such list is a family: one starting angle plus every whole number of full turns, forward or back.
3. Tangent: keep the one answer in [0, π) and write it + kπ. The other one-turn answer is that one + π, so the family already holds it.
4. Finish with the words: where k is any integer.
5. Check: put k = 1 and k = −1 into each family and confirm that each angle lands on a point with the right value.

## Watch Out

Mixing up the two steps. A family of sine or cosine solutions steps by a full turn, + 2kπ; a family of tangent solutions steps by a half turn, + kπ. For cos t = −[[√{2}|2]], writing [[3π|4]] + kπ would make [[7π|4]] (k = 1) a solution, but cos [[7π|4]] = [[√{2}|2]], the wrong sign. Before you write + kπ, ask: is this tangent? The one other case is sin t = 0 or cos t = 0, whose two families sit half a turn apart and may be joined into one with + kπ.

## Diagrams

![The graph of y = sin x for x from −6.5 to 9.6, with the period marked.](./assets/diagrams/writing-every-solution-with-the-period-picture-1.svg)

## Connections

- **Interactive lesson:** [Writing every solution with the period on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/writing-every-solution-with-the-period/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/writing-every-solution-with-the-period.md)
- **Previous in unit:** [Solving sin t = c, cos t = c and tan t = c on one turn](./solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn.md)
- **Next in unit:** [Equations with a multiple of the angle](./equations-with-a-multiple-of-the-angle.md)
- **Builds on:** [Solving sin t = c, cos t = c and tan t = c on one turn](../../trigonometry/trigonometric-equations/solving-sin-t-c-cos-t-c-and-tan-t-c-on-one-turn.md) — Finding every solution on one turn first
- **Comes back in:** [Equations with a multiple of the angle](../../trigonometry/trigonometric-equations/equations-with-a-multiple-of-the-angle.md) — Repeating each solution after a full turn
