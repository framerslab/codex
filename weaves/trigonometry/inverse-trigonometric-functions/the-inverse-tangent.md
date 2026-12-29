---
id: 3136a673-bc0b-5ba1-b4d8-13513dd45237
slug: the-inverse-tangent
title: The inverse tangent
summary: Think of a ramp.
extractiveSummary: Think of a ramp.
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
  - trigonometry/inverse-trigonometric-functions/the-inverse-cosine
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# The inverse tangent

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/the-inverse-tangent/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/the-inverse-tangent.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of a ramp. Its steepness is one number: how far it rises for each foot it runs forward. Tangent turns an angle into that steepness, since tan θ is rise divided by run. The **inverse tangent**, written arctan, works backward: you hand it a steepness and it hands back the angle. Every steepness can happen: 0 for flat ground, 1 for a 45° ramp, 1000 for an almost vertical cliff, a negative number for a downhill ramp. So arctan takes any number. But no ramp is perfectly vertical: straight up has no run, and rise ÷ 0 has no value. So the angle you get back is always strictly between straight down and straight up, −[[π|2]] and [[π|2]], and never either one.

## Core Rule

y = arctan x, also written y = tan⁻¹ x, means tan y = x and −[[π|2]] < y < [[π|2]].

Domain: all real numbers, (−∞, ∞). Range: (−[[π|2]], [[π|2]]), with both ends left out. Horizontal asymptotes: y = −[[π|2]] and y = [[π|2]].

## Key Steps

1. Read arctan(a) as a question: which angle, strictly between −[[π|2]] and [[π|2]], has tangent a? The input a is a tangent value, a steepness. The answer is an angle.
2. If a has a square root in its bottom, rewrite it to match the table: [[1|√{3}]] = [[√{3}|3]].
3. Use the sign of a to pick where to look on the right half of the unit circle: above the x-axis if a > 0, below it if a < 0, and at angle 0 if a = 0.
4. Find a in the tan θ column of the table and read the angle at the start of its row.
5. Check: work out the tangent of your angle as sine ÷ cosine and confirm it gives a, then confirm the angle is strictly between −[[π|2]] and [[π|2]].

## Watch Out

Answering with an angle outside the range. Tangent repeats every half turn, so −1 is the tangent of [[3π|4]], of [[7π|4]] and of −[[π|4]], and it is tempting to write the first one that comes to mind. Only the principal value, −[[π|4]], lies strictly between −[[π|2]] and [[π|2]], so arctan(−1) = −[[π|4]]. Before you write any inverse tangent, check that it is between −90° and 90°, with neither end allowed.

## Diagrams

![The unit circle with the point π/4 at 45° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/the-inverse-tangent-picture-1.svg)

![The unit circle with the point π/4 at 45° and its legs labelled x = cos θ and y = sin θ.](./assets/diagrams/the-inverse-tangent-picture-2.svg)

## Connections

- **Interactive lesson:** [The inverse tangent on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/the-inverse-tangent/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/the-inverse-tangent.md)
- **Previous in unit:** [The inverse cosine](./the-inverse-cosine.md)
- **Next in unit:** [Exact values by the sign and the quadrant](./exact-values-by-the-sign-and-the-quadrant.md)
- **Builds on:** [Horizontal and slant asymptotes](../../college-algebra/rational-functions/horizontal-and-slant-asymptotes.md) — Reading levels the outputs approach as horizontal asymptotes
