---
id: 9e9539ee-3c85-53c8-9b06-87ec5eddfa54
slug: using-the-formulas-from-one-value-of-each-angle
title: Using the formulas from one value of each angle
summary: 'Every sine or cosine sum formula and difference formula is a recipe with four ingredients: the
  sine and the cosine of the first angle, and the sine and the cosine of the second.'
extractiveSummary: 'Every sine or cosine sum formula and difference formula is a recipe with four ingredients:
  the sine and the cosine of the first angle, and the sine and the cosine of the second.'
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
  - trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/sum-and-difference-formulas/reading-a-formula-backwards
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Using the formulas from one value of each angle

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Sum and difference formulas on [Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/using-the-formulas-from-one-value-of-each-angle/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/using-the-formulas-from-one-value-of-each-angle.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every sine or cosine sum formula and difference formula is a recipe with four ingredients: the sine and the cosine of the first angle, and the sine and the cosine of the second. A problem often hands you only one of each pair, plus the quadrant each angle points into. That is enough to rebuild the rest. Picture a friend on a round path 17 steps from a fountain who says they are 8 steps north of it. That leaves two spots: 15 steps east of the fountain or 15 steps west. When they add that they are on the west side, you know exactly where they stand. Here the right triangle gives the size of the missing value, and the quadrant gives its sign, plus or minus.

## Core Rule

One value and the quadrant fix the other value of the same angle: cos a = ±√{1 − sin²a} and sin b = ±√{1 − cos²b}, each sign chosen by that angle's quadrant. Then sin(a + b) = sin a cos b + cos a sin b and cos(a − b) = cos a cos b + sin a sin b.

## Key Steps

1. Say in plain words what is given (one value of each angle and its quadrant) and what is asked (for example sin(a + b) and cos(a − b)).
2. Write the four-slot list sin a, cos a, sin b, cos b, and copy in the two given values.
3. Turn each given value into a right triangle: sine is [[y|r]] and cosine is [[x|r]], with any minus sign on x or y and r always positive.
4. Find the missing leg with x² + y² = r², then give it the sign its quadrant demands.
5. Write each missing value as that leg over r, so all four slots are full.

## Watch Out

Dropping the sign of the missing value. The square root gives only the size, as in √{225} = 15. Writing cos a = [[15|17]] for an angle in Quadrant II turns the main example's sin(a + b) = [[77|85]] into −[[13|85]]. Choose the sign from the quadrant in the same step where you take the root, before the value goes anywhere near a formula.

## Diagrams

![Read the sign of a missing value here: cosine is negative left of the y-axis (II and III), and sine is negative below the x-axis (III and IV).](./assets/diagrams/using-the-formulas-from-one-value-of-each-angle-picture-1.svg)

## Connections

- **Interactive lesson:** [Using the formulas from one value of each angle on Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/using-the-formulas-from-one-value-of-each-angle/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/using-the-formulas-from-one-value-of-each-angle.md)
- **Previous in unit:** [The tangent of a sum or a difference](./the-tangent-of-a-sum-or-a-difference.md)
- **Next in unit:** [Reading a formula backwards](./reading-a-formula-backwards.md)
- **Builds on:** [The cosine of a sum and the sine formulas](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas.md) — Applying the sine sum formula
