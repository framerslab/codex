---
id: e5836e05-382d-5ddc-b5ee-bdc998dfed04
slug: checking-for-extra-solutions-after-squaring
title: Checking for extra solutions after squaring
summary: Some trigonometric equations mix sine and cosine in a way none of the earlier methods can untangle,
  so you square both sides.
extractiveSummary: Some trigonometric equations mix sine and cosine in a way none of the earlier methods
  can untangle, so you square both sides.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - trigonometry
  - trigonometric-equations
tags:
- distilled-summary
- mathematics
- quarry-school
- trigonometric-equations
- trigonometry
relationships:
  prerequisites: &id001
  - trigonometry/trigonometric-equations/equations-a-calculator-finishes
  - trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle
  requires: *id001
  references:
  - college-algebra
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Checking for extra solutions after squaring

> **Distilled Summary** — Part of [Trigonometry](https://quarry.school/courses/trigonometry/) → Trigonometric equations on [Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Some trigonometric equations mix sine and cosine in a way none of the earlier methods can untangle, so you square both sides. Squaring is like fishing with a wide net: you catch every fish you wanted, plus a few you did not. After squaring, then, each answer you find is only a **candidate**, an answer that still has to pass a test. The test is the original equation, the one you started with. Put each candidate back into it. Keep the ones that make it true and throw the others back. A candidate that fails is an **extraneous solution**: extra, not real. Squaring sin t + cos t = 1, for example, hands you four candidates on one turn, and only two pass.

## Core Rule

If a = b, then a² = b², but a² = b² only tells you that a = b or a = −b. So squaring both sides never loses a solution and can add extraneous solutions: keep a candidate only if it makes the original equation true.

## Key Steps

1. Write the original equation where you will see it at the end. It is the judge.
2. Square both sides, the whole of each side at once, keeping the middle term: (a + b)² = a² + 2ab + b².
3. Use sin² t + cos² t = 1, get 0 alone on one side, factor, and set each factor equal to 0.
4. Solve each small equation on one turn, [0, 2π). Every answer you get is a candidate.
5. Put each candidate into the original equation, not the squared one. Keep it only if the two sides match, sign included.

## Watch Out

Writing the candidates as the answer. After squaring sin t + cos t = 1, the list 0, [[π|2]], π, [[3π|2]] looks finished, but at t = π the left side is sin π + cos π = 0 + (−1) = −1, not 1, and [[3π|2]] fails the same way. Put every candidate back into the original equation, never the squared one, before you write the answer.

## Diagrams

![The graph of y = 1.4142 sin(x + π/4) for x from 0 to 2π.](./assets/diagrams/checking-for-extra-solutions-after-squaring-picture-1.svg)

## Connections

- **Interactive lesson:** [Checking for extra solutions after squaring on Quarry School](https://quarry.school/courses/trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/trigonometry/trigonometric-equations/checking-for-extra-solutions-after-squaring.md)
- **Previous in unit:** [Equations a calculator finishes](./equations-a-calculator-finishes.md)
- **Builds on:** [The Pythagorean identities from the unit circle](../../trigonometry/trigonometric-identities/the-pythagorean-identities-from-the-unit-circle.md) — Simplifying with sin² t + cos² t = 1
