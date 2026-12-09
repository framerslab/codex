---
id: d9098650-1a44-5cb6-9112-aab030b95330
slug: the-tangent-of-a-sum-or-a-difference
title: The tangent of a sum or a difference
summary: The tangent of an angle measures steepness.
extractiveSummary: The tangent of an angle measures steepness.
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
  - trigonometry/sum-and-difference-formulas/exact-values-of-angles-such-as-15-degrees-and-75-degrees
  - trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/sum-and-difference-formulas/using-the-formulas-from-one-value-of-each-angle
  - trigonometry/sum-and-difference-formulas/reading-a-formula-backwards
  - trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The tangent of a sum or a difference

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Sum and difference formulas on [Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The tangent of an angle measures steepness. Picture a ramp leaning at that angle: its tangent is how far the ramp rises for each step across. A ramp at 45° rises 1 for every 1, so tan 45° = 1. Now you tilt the ramp further by a second angle. The new steepness is not the two steepnesses added together. The closer a ramp gets to straight up, the faster its steepness grows, and a ramp standing straight up has no steepness number at all. The sum formula for tangent gives the new steepness: add the two tangents on top; on the bottom, take 1 minus the two tangents multiplied together. When that bottom reaches 0, the ramp is standing straight up.

## Core Rule

tan(a + b) = [[tan a + tan b|1 − tan a tan b]] and tan(a − b) = [[tan a − tan b|1 + tan a tan b]]

Both need tan a and tan b to exist. When the bottom is 0, the tangent of the sum or difference is undefined.

## Key Steps

1. Say what is asked: the tangent of a sum or difference of two angles, either an exact value for one angle or a value from two tangents you are given.
2. If you start from one angle, write it as a sum or difference of two angles whose tangents you know. Leave out 90° and 270°, which have no tangent.
3. Choose by the sign between the angles: the sum formula for a + b, the difference formula for a − b.
4. Put each tangent in its place, and wrap a negative one in parentheses.
5. Work out the bottom first. If it is 0, stop: the tangent of the sum or difference is undefined.

## Watch Out

Putting the same sign on the bottom as on top, for example 1 + tan a tan b in the sum formula. The bottom always takes the other sign. Test it with 45° + 45° = 90°, where tangent does not exist: the bottom must come out 0, and only 1 − 1 · 1 does.

## Connections

- **Interactive lesson:** [The tangent of a sum or a difference on Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference.md)
- **Previous in unit:** [Exact values of angles such as 15 degrees and 75 degrees](./exact-values-of-angles-such-as-15-degrees-and-75-degrees.md)
- **Next in unit:** [Using the formulas from one value of each angle](./using-the-formulas-from-one-value-of-each-angle.md)
- **Builds on:** [The reciprocal and quotient identities](../../trigonometry/trigonometric-identities/the-reciprocal-and-quotient-identities.md) — Writing tangent as sine over cosine
- **Builds on:** [The cosine of a sum and the sine formulas](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas.md) — Expanding with the sine and cosine sum formulas
- **Comes back in:** [Reading a formula backwards](../../trigonometry/sum-and-difference-formulas/reading-a-formula-backwards.md) — Recognizing a fraction of tangents as a tangent formula
- **Comes back in:** [The double-angle formulas from the sum formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas.md) — Putting t for both angles in the tangent sum formula
