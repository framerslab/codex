---
id: c183f4d8-a156-5a53-9c94-de580df336b1
slug: the-cosine-of-a-difference-from-a-distance-on-the-circle
title: The cosine of a difference, from a distance on the circle
summary: Picture two seats on a Ferris wheel with a rope pulled tight from one to the other.
extractiveSummary: Picture two seats on a Ferris wheel with a rope pulled tight from one to the other.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - sum-and-difference-formulas
tags:
- distilled-summary
- mathematics
- quarry-school
- sum-and-difference-formulas
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  - trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas
  - trigonometry/sum-and-difference-formulas/reading-a-formula-backwards
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The cosine of a difference, from a distance on the circle

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Sum and difference formulas on [Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture two seats on a Ferris wheel with a rope pulled tight from one to the other. A straight line joining two points of a circle is called a **chord**. When the wheel turns, both seats move together, so the rope keeps its length: it depends only on the gap between the seats, not on where the wheel stopped. If one seat sits at angle a and the other at angle b, the gap is a − b. You can measure that chord twice: once where the seats are, and once after turning the wheel until one seat reaches the 3 o'clock spot. The two lengths must agree, and writing that down gives the **difference formula**: cos(a − b) = cos a cos b + sin a sin b.

## Core Rule

For every pair of angles a and b, in degrees or in radians: cos(a − b) = cos a cos b + sin a sin b.

## Key Steps

1. Read what is asked: cos(a − b) is the cosine of one angle, the gap a − b. It is not two cosines with a minus between them.
2. Name the angles: a is the angle before the minus sign and b is the angle after it.
3. Write the four values cos a, sin a, cos b and sin b from the unit circle or the special triangles, each with the sign its quadrant gives it.
4. Multiply the two cosines: cos a · cos b.
5. Multiply the two sines: sin a · sin b.

## Watch Out

Copying the minus sign. The angle inside is a − b, so a minus between the two products feels natural, but the formula has a plus: cos(a − b) = cos a cos b + sin a sin b. Catch it with a = b: the gap is 0° and cos 0° = 1, and only the plus gives cos²a + sin²a = 1.

## Diagrams

![An angle of 60°, turned counterclockwise from a side at 30°.](./assets/diagrams/the-cosine-of-a-difference-from-a-distance-on-the-circle-picture-1.svg)

## Connections

- **Interactive lesson:** [The cosine of a difference, from a distance on the circle on Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle.md)
- **Previous in unit:** [Why cos(a + b) is not cos a + cos b](./why-cos-a-b-is-not-cos-a-cos-b.md)
- **Next in unit:** [The cosine of a sum and the sine formulas](./the-cosine-of-a-sum-and-the-sine-formulas.md)
- **Builds on:** [The Pythagorean identities from the unit circle](../../trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md) — Simplifying with cos²t + sin²t = 1
- **Builds on:** [Why cos(a + b) is not cos a + cos b](../../trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b.md) — Reading cos(a − b) as one cosine of the gap
- **Comes back in:** [The cosine of a sum and the sine formulas](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas.md) — Starting from the formula for cos(a − b)
- **Comes back in:** [Reading a formula backwards](../../trigonometry/sum-and-difference-formulas/reading-a-formula-backwards.md) — Recognizing the pattern of a cosine formula
