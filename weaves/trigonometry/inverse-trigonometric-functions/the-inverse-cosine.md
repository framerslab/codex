---
id: ebeabf05-9417-56d9-966f-e7237a4c871f
slug: the-inverse-cosine
title: The inverse cosine
summary: Picture a protractor, the half-circle ruler for measuring angles, with its straight edge at the
  bottom.
extractiveSummary: Picture a protractor, the half-circle ruler for measuring angles, with its straight
  edge at the bottom.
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
  - trigonometry/inverse-trigonometric-functions/the-inverse-sine
  - trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/inverse-trigonometric-functions/the-inverse-tangent
  - trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# The inverse cosine

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Inverse trigonometric functions on [Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/the-inverse-cosine/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/the-inverse-cosine.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a protractor, the half-circle ruler for measuring angles, with its straight edge at the bottom. Number that edge −1 at the left end, 0 in the middle and 1 at the right end. Pick a spot on the edge, look straight up to the curved rim and read the angle there. Each spot lines up with exactly one angle, from 0° at the right end to 180° at the left. That is the inverse cosine. Cosine takes an angle and tells you how far left or right its point on the unit circle sits. The inverse cosine runs backward: give it the left-right position, and it hands back the one angle on the top half of the circle with that position.

## Core Rule

The inverse cosine (arccos) is the inverse function of cosine on the restricted domain [0, π]. So y = arccos x, also written y = cos^{−1} x, means cos y = x and 0 <= y <= π.

Domain of arccos: [−1, 1]. Range of arccos: [0, π].

## Key Steps

1. Check the input. It must be from −1 to 1, ends included. If it is not, stop: the inverse cosine is undefined there, because no point on the unit circle sits farther left than −1 or farther right than 1.
2. Say the question in words: find the angle from 0 to π whose cosine is the input. On the unit circle, that is the point on the top half whose x-coordinate equals the input.
3. Use the sign of the input to pick the quarter. A positive input puts the point on the top-right quarter, so the answer is from 0 up to [[π|2]]. An input of 0 puts it straight up, at [[π|2]]. A negative input puts it on the top-left quarter, so the answer is past [[π|2]], up to π.
4. In that quarter, name the special angle whose point has the input as its x-coordinate. For a negative input, find the positive twin first (the angle whose cosine is the same number without the minus sign) and mirror it across the vertical axis: the angle θ becomes π − θ. The table in this lesson lists all nine special inputs.
5. Check before you write: the cosine of your answer must equal the input, and the answer must lie from 0 to π. Give the exact value in radians unless the question asks for degrees.

## Watch Out

Answering a negative input with a negative angle, the way the inverse sine does: arccos(−[[1|2]]) = −[[π|3]] is wrong. The inverse cosine never answers below 0. A negative input puts the point left of the vertical axis on the top half, so the answer is past [[π|2]], up to π: here [[2π|3]]. Catch the slip by taking the cosine of what you wrote: cos(−[[π|3]]) = +[[1|2]], the wrong sign.

## Diagrams

![An angle of 180°, turned counterclockwise from the positive x axis.](./assets/diagrams/the-inverse-cosine-picture-1.svg)

## Connections

- **Interactive lesson:** [The inverse cosine on Quarry School](https://quarry.school/courses/trigonometry/inverse-trigonometric-functions/the-inverse-cosine/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/inverse-trigonometric-functions/the-inverse-cosine.md)
- **Previous in unit:** [The inverse sine](./the-inverse-sine.md)
- **Next in unit:** [The inverse tangent](./the-inverse-tangent.md)
- **Builds on:** [The inverse sine](../../trigonometry/inverse-trigonometric-functions/the-inverse-sine.md) — Comparing with the inverse sine's range, from −π/2 to π/2
- **Builds on:** [Why a trig function needs its domain cut before it can have an inverse](../../trigonometry/inverse-trigonometric-functions/why-a-trig-function-needs-its-domain-cut-before-it-can-have-an-inverse.md) — Cutting cosine to a domain where it is one-to-one
- **Comes back in:** [Exact values by the sign and the quadrant](../../trigonometry/inverse-trigonometric-functions/exact-values-by-the-sign-and-the-quadrant.md) — Using the inverse cosine's range on the top half
