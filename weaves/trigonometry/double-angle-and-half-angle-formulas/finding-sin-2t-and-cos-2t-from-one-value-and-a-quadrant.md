---
id: e2bb0645-56f3-5d4e-9126-31b4f907b3cb
slug: finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant
title: Finding sin 2t and cos 2t from one value and a quadrant
summary: Picture a ladder 13 feet long leaning on a wall, its top 5 feet up.
extractiveSummary: Picture a ladder 13 feet long leaning on a wall, its top 5 feet up.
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
  - trigonometry/double-angle-and-half-angle-formulas/the-three-forms-of-cos-2t-and-when-to-use-each
  - trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - trigonometry/double-angle-and-half-angle-formulas/the-power-reducing-formulas
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Finding sin 2t and cos 2t from one value and a quadrant

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Double-angle and half-angle formulas on [Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a ladder 13 feet long leaning on a wall, its top 5 feet up. Those two lengths are enough to find the third: the foot of the ladder stands 12 feet from the wall. But on which side of the wall? The lengths cannot tell you. Someone has to say left or right. Problems in this lesson work the same way. You get one value, such as sin t = [[5|13]], which fixes the lengths of a right triangle. You also get a quadrant, which says which way each short side points. From the two together you rebuild sin t and cos t with their signs, and the double-angle formulas do the rest.

## Core Rule

The reference triangle joins the center, a point (x, y) on the terminal side of t and the point (x, 0) on the x-axis: its legs, the two sides at the square corner, are |x| and |y| long, its long side is r, x² + y² = r² and r > 0. The given value is a ratio, so take the two of x, y and r it names from its top and bottom (sin t = [[5|13]]: y = 5, r = 13); x² + y² = r² gives the size of the third, and the quadrant the signs of x and y; then sin t = [[y|r]] and cos t = [[x|r]] go into sin 2t = 2 sin t cos t and cos 2t = cos² t − sin² t (or 2cos² t − 1, or 1 − 2 sin² t).

## Key Steps

1. Say what is given (one value of t and where t ends) and what is asked (sin 2t, cos 2t, or both).
2. Turn the given value into two sides of the reference triangle with sin t = [[y|r]], cos t = [[x|r]] or tan t = [[y|x]]. Put any minus sign on x or y, never on r.
3. Find the third side from x² + y² = r². For r keep the positive root; for a leg keep both roots for a moment.
4. Let the quadrant choose the leg's sign: x is negative left of the y-axis (Quadrants II and III), and y is negative below the x-axis (Quadrants III and IV). Plug the leg back into x² + y² = r² to confirm it.
5. Write sin t and cos t as signed fractions.

## Watch Out

The most common mistake is giving the new leg the wrong sign, nearly always by keeping the positive root without looking at the quadrant. x² = 144 gives 12 and −12, and only the quadrant chooses between them. The wrong sign is hard to spot: cos 2t comes out the same, because it uses only squares, and (sin 2t)² + (cos 2t)² = 1 still holds, yet sin 2t has the wrong sign. Sketch the point before you compute, and test sin 2t against the pattern: positive for t in Quadrant I or III, negative for t in Quadrant II or IV.

## Diagrams

![The point P(−12, 5), the ray from the origin through it and the right triangle it makes with the x axis.](./assets/diagrams/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant-picture-1.svg)

## Connections

- **Interactive lesson:** [Finding sin 2t and cos 2t from one value and a quadrant on Quarry School](https://quarry.school/courses/trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/double-angle-and-half-angle-formulas/finding-sin-2t-and-cos-2t-from-one-value-and-a-quadrant.md)
- **Previous in unit:** [The three forms of cos 2t and when to use each](./the-three-forms-of-cos-2t-and-when-to-use-each.md)
- **Next in unit:** [The power-reducing formulas](./the-power-reducing-formulas.md)
- **Builds on:** [The double-angle formulas from the sum formulas](../../trigonometry/double-angle-and-half-angle-formulas/the-double-angle-formulas-from-the-sum-formulas.md) — Using sin 2t = 2 sin t cos t
