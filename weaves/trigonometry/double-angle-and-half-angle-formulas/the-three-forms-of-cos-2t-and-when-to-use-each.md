---
id: 6325fa8f-88a6-5f89-88cf-73e2e1e67bc5
slug: the-three-forms-of-cos-2t-and-when-to-use-each
title: The three forms of cos 2t and when to use each
summary: Picture a parking meter that takes coins, a card, or a phone.
extractiveSummary: Picture a parking meter that takes coins, a card, or a phone.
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
  - trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant
  - trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas
  - trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The three forms of cos 2t and when to use each

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a parking meter that takes coins, a card, or a phone. The fee is the same whichever you use, so you pay with what is in your pocket. cos 2t, the cosine of an angle twice as big as t, works the same way. The last lesson wrote it as cos²t − sin²t, where cos²t means cos t times itself. That way needs both cos t and sin t. But the two squares always add up to 1, so knowing one square tells you the other. Trading one for the other gives two more ways to write the same cos 2t: one needs only cos t, and one needs only sin t. You use the way that fits what you know.

## Core Rule

For every angle t, cos 2t = cos²t − sin²t = 2cos²t − 1 = 1 − 2sin²t. Know cos t only: use 2cos²t − 1. Know sin t only: use 1 − 2sin²t. Know both: use cos²t − sin²t.

## Key Steps

1. Say what you have and what you want: the problem gives cos t, sin t, or both, and wants cos 2t, the cosine of the angle twice as big.
2. Pick the form that uses only what you have: cos t alone, the cosine form 2cos²t − 1; sin t alone, the sine form 1 − 2sin²t; both, the first form cos²t − sin²t.
3. Put the known value in parentheses and square it: square the top and the bottom, and a minus sign disappears.
4. Double, then subtract, in the order the form shows. Write 1 as a fraction with the same bottom before you subtract.
5. Check: the answer must be between −1 and 1. Then find the missing square from sin²t + cos²t = 1, work a second form, and compare.

## Watch Out

Putting the value into the wrong form. With sin t = [[1|3]], writing 2 · ([[1|3]])² − 1 = −[[7|9]] uses the cosine form for a sine value; the sine form gives 1 − 2 · [[1|9]] = [[7|9]]. The two answers differ only in sign, so the slip is hard to spot. Before you substitute, check that the letter in the form, sin or cos, matches the letter of the value you know, and try the form at t = 0: a true form gives 1.

## Connections

- **Interactive lesson:** [The three forms of cos 2t and when to use each on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each.md)
- **Previous in unit:** [The double-angle formulas from the sum formulas](./the-double-angle-formulas-from-the-sum-formulas.md)
- **Next in unit:** [Finding sin 2t and cos 2t from one value and a quadrant](./finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant.md)
- **Builds on:** [The double-angle formulas from the sum formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas.md) — Starting from cos 2t = cos²t − sin²t
- **Builds on:** [The Pythagorean identities from the unit circle](../../trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md) — Replacing one square with the Pythagorean identity
- **Comes back in:** [The power-reducing formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas.md) — Solving a form of cos 2t for the square
- **Comes back in:** [Equations with a double angle](../../trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle.md) — Choosing the form of cos 2t that matches the rest of the equation
