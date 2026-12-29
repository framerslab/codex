---
id: b0798859-3c48-5055-b8a6-d565ae7ede28
slug: why-cos-a-b-is-not-cos-a-cos-b
title: Why cos(a + b) is not cos a + cos b
summary: Picture a Ferris wheel whose seats sit 1 unit from the center, with your seat starting at the
  far right.
extractiveSummary: Picture a Ferris wheel whose seats sit 1 unit from the center, with your seat starting
  at the far right.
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
  - trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Why cos(a + b) is not cos a + cos b

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Sum and difference formulas on [Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a Ferris wheel whose seats sit 1 unit from the center, with your seat starting at the far right. The cosine of a turn tells how far right of the center your seat ends up. Turn 45° upward: your seat is about 0.7 to the right. Turn 45° more: you are at the very top, 0 to the right. Now try the tempting shortcut and add the two single-turn answers: 0.7 + 0.7 = 1.4. That would put your seat 1.4 to the right, farther out than any seat on the wheel can go. Two turns in a row do not add their cosines, because the wheel is round. Turn first, then read the cosine of the whole turn.

## Core Rule

cos(a + b) ≠ cos a + cos b in general: for example, cos([[π|4]] + [[π|4]]) = cos [[π|2]] = 0, while cos [[π|4]] + cos [[π|4]] = √{2}. Sine behaves the same way: sin(a + b) ≠ sin a + sin b in general.

## Key Steps

1. Read the parentheses as an instruction: cos(a + b) means add the angles first, then take one cosine of the total.
2. To test a claim such as cos(a + b) = cos a + cos b, pick angles whose exact values you know from the unit circle: 0, [[π|6]], [[π|4]], [[π|3]], [[π|2]] or π.
3. Work the left side: add the angles, find where the total turn lands on the unit circle, and read the x of that point.
4. Work the right side: read the x for each angle on its own, then add the two numbers.
5. Compare the two sides. If they differ, the claim is false and your pair is a counterexample. If they agree, nothing is proved yet: try another pair.

## Watch Out

Splitting the cosine over the plus sign: writing cos(a + b) = cos a + cos b, or its twin cos(2a) = 2 cos a. Avoid it by adding the angles first and taking one cosine of the total, then checking that the answer lies from −1 to 1.

## Diagrams

![An angle of 90° split into 45° and 45°.](./assets/diagrams/why-cos-a-b-is-not-cos-a-cos-b-picture-1.svg)

## Connections

- **Interactive lesson:** [Why cos(a + b) is not cos a + cos b on Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/why-cos-a-b-is-not-cos-a-cos-b.md)
- **Next in unit:** [The cosine of a difference, from a distance on the circle](./the-cosine-of-a-difference-from-a-distance-on-the-circle.md)
- **Builds on:** [What an identity is and how it differs from an equation](../../trigonometry/trigonometric-identities/what-an-identity-is-and-how-it-differs-from-an-equation.md) — Disproving a claimed identity with one counterexample
- **Comes back in:** [The cosine of a difference, from a distance on the circle](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle.md) — Reading cos(a − b) as one cosine of the gap
