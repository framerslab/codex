---
id: 98b712ef-ccb8-50e4-aaee-2c66e277917c
slug: a-function-and-its-inverse-undo-each-other-with-conditions
title: A function and its inverse undo each other, with conditions
summary: Picture a Ferris wheel of radius 1 turning counterclockwise.
extractiveSummary: Picture a Ferris wheel of radius 1 turning counterclockwise.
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
  - trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant
  - college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/mixing-the-functions-with-a-right-triangle
  - calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# A function and its inverse undo each other, with conditions

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a Ferris wheel of radius 1 turning counterclockwise. Your seat's height above the center is the sine of your angle. A helper hears only your height and must name your seat. Most heights belong to two seats, one on the rising right half and one on the falling left half, so the helper has a fixed rule: always name the seat on the right half. Turn by an angle from −[[π|2]] to [[π|2]], which puts you on the right half, and the helper names your seat by that very angle, so you get your angle back. Ride an extra lap first, as with [[13π|6]], and the helper still names your seat, but by its first-lap angle, [[π|6]]. Sit on the left half and the helper names a different seat at the same height. Starting from a height always works, as long as the wheel reaches it: the seat the helper names sits at that very height.

## Core Rule

sin(arcsin x) = x for x in [−1, 1] (undefined for other x); arcsin(sin x) = x for x in [−[[π|2]], [[π|2]]], and for any other x it is the angle in [−[[π|2]], [[π|2]]] with the same sine.

cos(arccos x) = x for x in [−1, 1] (undefined for other x); arccos(cos x) = x for x in [0, π], and for any other x it is the angle in [0, π] with the same cosine.

## Key Steps

1. Say what the problem asks, reading from the inside out: arcsin(sin θ) means 'take the sine of θ, then find the angle in [−[[π|2]], [[π|2]]] with that sine'.
2. Name the outside function; it decides the test. A trig function outside needs the number inside to be one its inverse accepts: from −1 to 1 for sin and cos, any number for tan. An inverse outside needs the angle inside to lie in its range: [−[[π|2]], [[π|2]]] for arcsin, [0, π] for arccos, (−[[π|2]], [[π|2]]) for arctan.
3. If the test passes, the two undo each other, and the answer is the number or angle you started with.
4. If a trig function is outside and the test fails, the inverse does not exist there: write undefined.
5. If an inverse is outside and the test fails, do not cancel. First make sure the inside value exists: tan([[π|2]]) does not, so arctan(tan([[π|2]])) is undefined. Then find the inside value exactly from the unit circle, then find the angle in the range with that value by the four-step method of the last lesson.

## Watch Out

Canceling on sight. arcsin and sine look as if they cross out, so it is tempting to write arcsin(sin([[5π|6]])) = [[5π|6]]. Before you cancel, test the angle against the range of the outside inverse. [[5π|6]] is past [[π|2]] = [[3π|6]], so it fails; work from the inside instead: sin([[5π|6]]) = [[1|2]], then arcsin([[1|2]]) = [[π|6]].

## Diagrams

![Two machines in a row: 5π/6 goes into sin, 1/2 comes out and goes into arcsin, and π/6 comes out.](./assets/diagrams/a-function-and-its-inverse-undo-each-other-with-conditions-picture-1.svg)

## Connections

- **Interactive lesson:** [A function and its inverse undo each other, with conditions on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions.md)
- **Previous in unit:** [Exact values by the sign and the quadrant](./exact-values-by-the-sign-and-the-quadrant.md)
- **Next in unit:** [Mixing the functions with a right triangle](./mixing-the-functions-with-a-right-triangle.md)
- **Builds on:** [A function and its inverse undo each other](../../college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other.md) — Composing a function and its inverse, with each domain stated
- **Builds on:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Reading arcsin x as the angle whose sine is x
- **Comes back in:** [Chain Rule and implicit derivatives](../../calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md) — Using inverse trig identities and implicit differentiation to derive arcsin, arccos, and arctan derivatives.
