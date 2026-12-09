---
id: 9b02bf04-4e57-52ec-9fb6-be30982d0c86
slug: reading-a-formula-backwards
title: Reading a formula backwards
summary: 'In the earlier lessons each sum formula and difference formula worked forwards: one thing, sin(x
  − y), came apart into four pieces.'
extractiveSummary: 'In the earlier lessons each sum formula and difference formula worked forwards: one
  thing, sin(x − y), came apart into four pieces.'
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
  - trigonometry/sum-and-difference-formulas/using-the-formulas-from-one-value-of-each-angle
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas
  - trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle
  - trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference
  requires: *id001
  references:
  - college-algebra
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Reading a formula backwards

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Sum and difference formulas on [Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/reading-a-formula-backwards/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/reading-a-formula-backwards.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

In the earlier lessons each sum formula and difference formula worked forwards: one thing, sin(x − y), came apart into four pieces. Reading a formula backwards is the reverse. Picture a suitcase. Unpacking it lays four things out on the bed in a set arrangement. If you walk in and see those four things in exactly that arrangement, you know which suitcase they came out of, and you can pack them back into one. This pays off when the pieces are hard to work with and the suitcase is not. You cannot find sin 83° from the special angles, yet sin 83° cos 23° − cos 83° sin 23° packs into sin(83° − 23°), which is sin 60° = [[√{3}|2]].

## Core Rule

sin x cos y − cos x sin y = sin(x − y), for every pair of angles x and y. Every other sum formula and difference formula can be read from right to left in the same way, the tangent ones wherever they are defined; the table lists all six.

## Key Steps

1. Name the two functions in each product. A sine times a cosine in both products points to a sine formula. A cosine times a cosine in one product and a sine times a sine in the other point to a cosine formula. A fraction of tangents points to a tangent formula.
2. Check that the same two angles appear in both products, that each angle switches function from one product to the other, and that no number multiplies only one product. If any check fails, stop: no formula packs it.
3. Choose between x + y and x − y with Sine Same, Cosine Changes: a sine pattern keeps the sign between the products as the sign between the angles, a cosine pattern switches it, and a tangent fraction keeps it on top and switches it on the bottom.
4. For a difference, put first the angle whose sine, or tangent, comes before the minus sign. With cosine the order does not matter.
5. Work out the one angle, giving fractions with π a common bottom, then evaluate its sine, cosine or tangent, or keep the shorter expression when the angle holds a letter.

## Watch Out

Taking the angles in the order they are printed. In a sine difference, the first angle is the one whose sine sits in the product before the minus sign, wherever that sine is written. So cos 20° sin 65° − sin 20° cos 65° is sin(65° − 20°) = [[√{2}|2]], not sin(20° − 65°). The wrong order gives the negative of the right answer, because sin(−45°) = −sin 45°. Before you subtract, find the sine in the product before the minus sign and put its angle first.

## Connections

- **Interactive lesson:** [Reading a formula backwards on Quarry School](https://quarry.school/courses/trigonometry/sum-and-difference-formulas/reading-a-formula-backwards/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/sum-and-difference-formulas/reading-a-formula-backwards.md)
- **Previous in unit:** [Using the formulas from one value of each angle](./using-the-formulas-from-one-value-of-each-angle.md)
- **Builds on:** [The cosine of a sum and the sine formulas](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-sum-and-the-sine-formulas.md) — Recognizing the expanded sine difference formula
- **Builds on:** [The cosine of a difference, from a distance on the circle](../../trigonometry/sum-and-difference-formulas/the-cosine-of-a-difference-from-a-distance-on-the-circle.md) — Recognizing the pattern of a cosine formula
- **Builds on:** [The tangent of a sum or a difference](../../trigonometry/sum-and-difference-formulas/the-tangent-of-a-sum-or-a-difference.md) — Recognizing a fraction of tangents as a tangent formula
