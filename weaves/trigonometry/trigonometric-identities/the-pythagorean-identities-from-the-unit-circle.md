---
id: 6e98e948-f29b-5a53-b978-c8355d3004e7
slug: the-pythagorean-identities-from-the-unit-circle
title: The Pythagorean identities from the unit circle
summary: Picture a dog on a leash 1 meter long, tied to a post.
extractiveSummary: Picture a dog on a leash 1 meter long, tied to a post.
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
  - trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/trigonometric-identities/even-and-odd-what-a-negative-angle-does
  - trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step
  - trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle
  - trigonometry/trigonometric-equations/rewriting-with-an-identity-first
  - trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring
  - trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The Pythagorean identities from the unit circle

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric identities on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a dog on a leash 1 meter long, tied to a post. With the leash tight, the dog stays on a circle. You can describe its spot with two walks from the post: so far east, then so far north (a walk west or south counts as negative). The two walks and the leash form a right triangle, so (east)² + (north)² = 1². On the unit circle the east walk is cos t and the north walk is sin t, so sin²t + cos²t = 1 for every angle t. This is the first **Pythagorean identity**. Divide it by cos²t, or by sin²t, and two more appear: one for tangent and secant, one for cotangent and cosecant.

## Core Rule

sin²t + cos²t = 1 for every angle t.

1 + tan²t = sec²t for every angle t with cos t ≠ 0.

1 + cot²t = csc²t for every angle t with sin t ≠ 0.

## Key Steps

1. Write the parent identity: sin²t + cos²t = 1.
2. Choose what to divide by: cos²t to reach tangent and secant, sin²t to reach cotangent and cosecant.
3. Set cos t (or sin t) equal to 0 to find the angles to throw out: cos t = 0 at 90° and 270°, sin t = 0 at 0° and 180°, and at every angle ending at those same points.
4. Divide every term on both sides by the chosen amount, the 1 included.
5. Split the left side into one fraction per term.

## Watch Out

Keeping only the positive square root. A Pythagorean identity gives the size of the missing value, not its sign. With sin t = [[3|5]] and t in quadrant II, cos²t = 1 − [[9|25]] = [[16|25]], so cos t is [[4|5]] or −[[4|5]]; in quadrant II the point sits left of the y-axis, so cos t = −[[4|5]]. After every square root, write both signs and let the quadrant choose.

## Diagrams

![The unit circle with the point P at 30° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/the-pythagorean-identities-from-the-unit-circle-picture-1.svg)

## Connections

- **Interactive lesson:** [The Pythagorean identities from the unit circle on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md)
- **Previous in unit:** [The reciprocal and quotient identities](./the-reciprocal-and-quotient-identities.md)
- **Next in unit:** [Even and odd: what a negative angle does](./even-and-odd-what-a-negative-angle-does.md)
- **Comes back in:** [Simplifying an expression step by step](../../trigonometry/trigonometric-identities/simplifying-an-expression-step-by-step.md) — Using the Pythagorean identities as named steps
- **Comes back in:** [Proving an identity by working on one side](../../trigonometry/trigonometric-identities/proving-an-identity-by-working-on-one-side.md) — Using the Pythagorean identities and their rearrangements as known facts
- **Comes back in:** [The cosine of a difference, from a distance on the circle](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle.md) — Simplifying with cos²t + sin²t = 1
- **Comes back in:** [Rewriting with an identity first](../../trigonometry/trigonometric-equations/rewriting-with-an-identity-first.md) — Replacing a squared function with the Pythagorean identity
- **Comes back in:** [Checking for extra solutions after squaring](../../trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring.md) — Simplifying with sin² t + cos² t = 1
- **Comes back in:** [The three forms of cos 2t and when to use each](../../trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each.md) — Replacing one square with the Pythagorean identity
