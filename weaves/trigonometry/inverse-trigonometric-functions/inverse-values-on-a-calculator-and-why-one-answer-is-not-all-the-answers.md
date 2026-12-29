---
id: 8161ec4e-38fa-5ecc-bd45-0620df43e8eb
slug: inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers
title: Inverse values on a calculator, and why one answer is not all the answers
summary: Picture a Ferris wheel.
extractiveSummary: Picture a Ferris wheel.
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
  - trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/solving-right-triangles/an-angle-from-two-sides
  - trigonometry/trigonometric-equations/equations-a-calculator-finishes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Inverse values on a calculator, and why one answer is not all the answers

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a Ferris wheel. In every turn your seat passes each height between the bottom and the top twice: once on the way up and once on the way down. The top and the bottom themselves come once. Ask a careful friend when your seat was 0.6 of the way from the center up to the top, and you hear both moments. Ask your calculator and you hear one, the moment on the way up, because its sin⁻¹ key was built to give a single answer, the principal value. So the calculator is a quick helper with two habits you must manage. It speaks degrees or radians, and you choose which before you ask. It always gives one answer, so when a question wants every angle in a full turn, you find the twin yourself.

## Core Rule

The sin⁻¹, cos⁻¹ and tan⁻¹ keys (arcsin, arccos and arctan: the inverse sine, inverse cosine and inverse tangent) give only the principal value: sin⁻¹ k in [−[[π|2]], [[π|2]]], cos⁻¹ k in [0, π], tan⁻¹ k in (−[[π|2]], [[π|2]]), named in the units the mode is set to.

On [0, 2π), sin t = k and cos t = k have two solutions when −1 < k < 1, one when k = 1 or k = −1, and none when k < −1 or k > 1; tan t = k has two for every k. With the reference angle α = the key pressed on |k|, the solutions are the angles among α, π − α, π + α and 2π − α (in degrees α, 180° − α, 180° + α, 360° − α) that lie in the quadrants where the function has the sign of k. When k is 0, for any of the three, or when k is 1 or −1 for sine or cosine, the answers sit on the axes, in no quadrant: keep each of those candidates in [0, 2π) that solves the equation (sin t = 0 at 0 and π, cos t = 0 at [[π|2]] and [[3π|2]], tan t = 0 at 0 and π).

## Key Steps

1. Read the units in the question: π or [0, 2π) means radians; a degree sign, as in [0°, 360°), means degrees. Set that mode in the calculator's mode or setup menu.
2. Test the mode with one press: sin⁻¹(1). Radian mode shows 1.570796327, which is [[π|2]]; degree mode shows 90.
3. Find the inverse key: sin⁻¹, cos⁻¹ and tan⁻¹ are usually printed above sin, cos and tan, so press 2nd or SHIFT first. The x⁻¹ key is a different key: it means 1 over a number.
4. Type the number in parentheses and press enter. In radian mode sin⁻¹(0.6) shows 0.6435011088: one angle, the principal value.
5. Keep every digit: write the next step into the same line, such as π − sin⁻¹(0.6), or use the answer key. Use the π key, never 3.14.

## Watch Out

**The one-answer trap.** Writing only the calculator's number, t ≈ 0.6435, for sin t = 0.6 on [0, 2π). The key gives one principal value, but the circle has a second point at the same height. Whenever a question asks for every solution on a full turn, expect sin t = k and cos t = k to have two answers when k is strictly between −1 and 1, one when k is 1 or −1, and none beyond, and tan t = k to have two for every k; find the twin with the quadrant rule.

**The mode trap.** Pressing the key in the wrong mode. In degree mode sin⁻¹(0.6) shows 36.87, which cannot be a radian answer on [0, 2π) because it is bigger than 2π ≈ 6.2832. Match the mode to the question (π means radians, a degree sign means degrees) and test with sin⁻¹(1) before you start.

## Diagrams

![The graph of y = sin x for x from 0 to 6.3, solid, beside y = 0.6, dashed.](./assets/diagrams/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers-picture-1.svg)

## Connections

- **Interactive lesson:** [Inverse values on a calculator, and why one answer is not all the answers on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/inverse-values-on-a-calculator-and-why-one-answer-is-not-all-the-answers.md)
- **Previous in unit:** [Mixing the functions with a right triangle](./mixing-the-functions-with-a-right-triangle.md)
- **Builds on:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Knowing the inverse keys give the principal value only
- **Comes back in:** [An angle from two sides](../../trigonometry/solving-right-triangles/an-angle-from-two-sides.md) — Finding the angle with the inverse keys
- **Comes back in:** [Equations a calculator finishes](../../trigonometry/trigonometric-equations/equations-a-calculator-finishes.md) — Knowing an inverse key shows only one angle
