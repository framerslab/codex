---
id: e6019d3e-5ffe-51f5-862a-002089649ea0
slug: the-power-reducing-formulas
title: The power-reducing formulas
summary: A square such as sin² t means sin t times itself.
extractiveSummary: A square such as sin² t means sin t times itself.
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
  - trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant
  - trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each
  - college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The power-reducing formulas

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A square such as sin² t means sin t times itself. The little raised 2 is its power. Squares are awkward: you know how to graph and handle a plain cosine wave, but not a squared one. A **power-reducing formula** trades the square for a plain cosine of the doubled angle. Picture a seesaw whose pivot sits at height one half. On one end rides cos² t, on the other sin² t. Their heights always add to 1, so whatever one end gains above one half, the other loses below it. The cos² t end sits half of cos 2t above the pivot. So cos² t is one half plus half of cos 2t, and sin² t is one half minus it.

## Core Rule

sin² t = [[1 − cos 2t|2]] and cos² t = [[1 + cos 2t|2]], for every angle t.

Dividing the first by the second gives tan² t = [[1 − cos 2t|1 + cos 2t]], wherever cos 2t ≠ −1.

## Key Steps

1. Find the square, sin² or cos² of some angle, and read the whole angle inside it: in cos² 3t the angle is 3t.
2. Choose the formula by the name: a sine squared takes the minus, sin² A = [[1 − cos 2A|2]]; a cosine squared takes the plus, cos² A = [[1 + cos 2A|2]].
3. Double the whole angle for the new cosine: 3t becomes 6t, and 75° becomes 150°.
4. Keep the bottom 2, and multiply any number in front through: 6 · [[1 − cos 2t|2]] = 3(1 − cos 2t) = 3 − 3 cos 2t.
5. If a new square shows up, such as cos² 2t, use the cosine formula again with the angle doubled again: cos² 2t = [[1 + cos 4t|2]].

## Watch Out

Forgetting to double the angle. The cosine on the right always carries twice the angle of the square on the left: sin² t goes with cos 2t, cos² 3t with cos 6t, sin² 40° with cos 80°. Writing [[1 − cos t|2]] for sin² t gives [[1|2]] at t = 90°, where sin² 90° is 1. Before moving on, point at the angle in the square, double it, and make sure that double is what you wrote.

## Diagrams

![The graph of y = −0.5 cos 2x + 0.5, solid, beside y = 0.5 cos 2x + 0.5, dashed, with the midline marked.](./assets/diagrams/the-power-reducing-formulas-picture-1.svg)

## Connections

- **Interactive lesson:** [The power-reducing formulas on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas.md)
- **Previous in unit:** [Finding sin 2t and cos 2t from one value and a quadrant](./finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant.md)
- **Next in unit:** [The half-angle formulas and the sign of the answer](./the-half-angle-formulas-and-the-sign-of-the-answer.md)
- **Builds on:** [The three forms of cos 2t and when to use each](../../trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each.md) — Solving a form of cos 2t for the square
- **Builds on:** [Solving a formula for one variable](../../college-algebra/linear-and-rational-equations/solving-a-formula-for-one-variable.md) — Isolating one quantity in a formula
- **Comes back in:** [The half-angle formulas and the sign of the answer](../../trigonometry/double-angle-and-half-angle-formulas/the-half-angle-formulas-and-the-sign-of-the-answer.md) — Reading a power-reducing formula with t/2 in place of the angle
