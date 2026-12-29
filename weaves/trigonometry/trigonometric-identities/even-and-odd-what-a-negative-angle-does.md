---
id: abeaf7b4-f2c7-5b3f-9703-f4591adae5d8
slug: even-and-odd-what-a-negative-angle-does
title: 'Even and odd: what a negative angle does'
summary: Picture a tree at the edge of a still lake.
extractiveSummary: Picture a tree at the edge of a still lake.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - trigonometric-identities
tags:
- distilled-summary
- mathematics
- quarry-school
- trigonometric-identities
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Even and odd: what a negative angle does

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a tree at the edge of a still lake. Its reflection sits right under it: the same spot along the shore, but where the tree points up, the reflection points down. The unit circle has a lake too: the x-axis. Turn by an angle t, say 40°, from the positive x-axis and you reach a point above the axis. Turn by the same amount the other way, which is the negative angle −t, and you reach that point's reflection below the axis. A reflection keeps the left-right place and swaps up for down. Cosine is the left-right place (the x) and sine is the height (the y), so cosine stays the same and sine changes sign.

## Core Rule

cos(−t) = cos t and sin(−t) = −sin t for every angle t, and so tan(−t) = −tan t wherever cos t ≠ 0. These are identities. A function f is an even function when f(−t) = f(t), and an odd function when f(−t) = −f(t), for every t where f has a value: cosine is even; sine and tangent are odd.

## Key Steps

1. Look at the angle: a minus sign in front of it means the same size of turn in the other direction.
2. Name the function in front of the angle.
3. Cosine or secant: drop the minus, because they are even. cos(−t) becomes cos t.
4. Sine, cosecant, tangent or cotangent: move the minus out in front of the function, because they are odd. sin(−t) becomes −sin t.
5. If the function is squared or cubed, rewrite inside the parentheses first and apply the power after.

## Watch Out

The most common slip is pulling the minus out of cosine: writing cos(−t) = −cos t. Only the odd functions (sine, cosecant, tangent, cotangent) carry the minus out in front. Cosine and secant are even and drop it, because the mirror across the x-axis never moves the x. Say **cos keeps, sin flips** before you write the next line.

## Diagrams

![The unit circle with the point (cos t, −sin t) at 320° and its two legs to the axes.](./assets/diagrams/even-and-odd-what-a-negative-angle-does-picture-1.svg)

## Connections

- **Interactive lesson:** [Even and odd: what a negative angle does on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does.md)
- **Previous in unit:** [The Pythagorean identities from the unit circle](./the-pythagorean-identities-from-the-unit-circle.md)
- **Next in unit:** [Simplifying an expression step by step](./simplifying-an-expression-step-by-step.md)
- **Comes back in:** [Simplifying an expression step by step](../../trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md) — Removing negative angles with the even and odd rules
- **Comes back in:** [The cosine of a sum and the sine formulas](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas.md) — Replacing cos(−b) and sin(−b)
