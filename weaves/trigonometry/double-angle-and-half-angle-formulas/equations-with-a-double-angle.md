---
id: 7ff40ede-8f45-5d36-a40c-69eb63010ee1
slug: equations-with-a-double-angle
title: Equations with a double angle
summary: Picture two Ferris wheels, each of radius 1.
extractiveSummary: Picture two Ferris wheels, each of radius 1.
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
  - trigonometry/double-angle-and-half-angle-formulas/exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees
  - trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas
  - trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each
  requires: *id001
  references:
  - college-algebra
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Equations with a double angle

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture two Ferris wheels, each of radius 1. Both riders start level with the centers; the second wheel turns twice as fast. The slow rider's height above the center is sin t; the fast rider's is sin 2t. So sin 2t = sin t asks: when, during one turn of the slow wheel, are the riders equally high? First rewrite the fast height so it uses the angle t alone. Then move everything to one side, so the other side is 0, and split that side into pieces that multiply, called factors. If pieces multiply to 0, one piece is 0, so each factor gives its own answers. Never divide by sin t: that throws away the moments when both riders are level with the centers.

## Core Rule

If A · B = 0, then A = 0 or B = 0 (the zero-product property).

To solve an equation with a double angle for 0 ≤ t < 2π: rewrite the double angle so only t appears, move every term to one side so the other side is 0, factor, and set each factor equal to 0. Never divide both sides by sin t or cos t, which can be 0.

The pattern: sin 2t = sin t becomes 2 sin t cos t − sin t = 0, then sin t (2 cos t − 1) = 0, so sin t = 0 or cos t = [[1|2]].

## Key Steps

1. Say what the question asks: every angle t with 0 ≤ t < 2π that makes the two sides equal.
2. Rewrite the double angle so only t appears: sin 2t = 2 sin t cos t. For cos 2t, use 1 − 2sin²t when the rest of the equation is in sine and 2cos²t − 1 when it is in cosine.
3. Move every term to one side by adding or subtracting, so the other side is 0. Never divide by anything that contains t.
4. Factor: pull out the piece every term shares, or factor the quadratic.
5. Set each factor equal to 0, and solve each small equation on the unit circle with the table in this lesson.

## Watch Out

Dividing both sides by sin t (or cos t) to make the equation shorter. It looks harmless, but wherever sin t = 0 that is a division by 0, and those angles are answers: dividing sin 2t = sin t by sin t loses t = 0 and t = π. Subtract instead, factor sin t out, and give sin t = 0 its own small equation.

## Diagrams

![The graph of y = sin 2x for x from 0 to 2π, solid, beside y = sin x, dashed.](./assets/diagrams/equations-with-a-double-angle-picture-1.svg)

## Connections

- **Interactive lesson:** [Equations with a double angle on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/equations-with-a-double-angle.md)
- **Previous in unit:** [Exact values such as sin 22.5 degrees and cos 105 degrees](./exact-values-such-as-sin-22-5-degrees-and-cos-105-degrees.md)
- **Builds on:** [The double-angle formulas from the sum formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas.md) — Rewriting sin 2t in terms of t
- **Builds on:** [The three forms of cos 2t and when to use each](../../trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each.md) — Choosing the form of cos 2t that matches the rest of the equation
