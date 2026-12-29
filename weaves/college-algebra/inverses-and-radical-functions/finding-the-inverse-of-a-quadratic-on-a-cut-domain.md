---
id: bf0d1465-1ae1-5e5c-904e-df0ba0a3d6db
slug: finding-the-inverse-of-a-quadratic-on-a-cut-domain
title: Finding the inverse of a quadratic on a cut domain
summary: Think about putting on socks, then shoes.
extractiveSummary: Think about putting on socks, then shoes.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - inverses-and-radical-functions
tags:
- college-algebra
- distilled-summary
- inverses-and-radical-functions
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving
  - college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse
  - college-algebra/inverse-functions/domain-and-range-trade-places
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Finding the inverse of a quadratic on a cut domain

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Inverses and radical functions on [Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think about putting on socks, then shoes. To undo that, you take off the shoes first, then the socks: the same steps, in backward order, each one reversed. Finding an inverse function works the same way. If f squares an input and then adds 3, the inverse subtracts 3 and then undoes the square. Undoing the square is the one step that needs care. Suppose a friend says: I am 2 blocks from your home. That does not say east or west. Undoing a square has the same problem: a square above 0 comes from two numbers, one plus and one minus. The restricted domain from the last lesson is the missing direction. It tells you which half of the parabola was kept, and that picks the sign.

## Core Rule

For f(x) = a(x − h)² + k on the restricted domain x ≥ h, the inverse function is f⁻¹(x) = h + √{(x − k) ÷ a}. On the restricted domain x ≤ h it is f⁻¹(x) = h − √{(x − k) ÷ a}. The domain of f⁻¹ is the range of f, and the range of f⁻¹ is the restricted domain of f.

## Key Steps

1. Write y in place of f(x), and write the restricted domain (the cut domain) beside it as a note, for example x ≥ 3.
2. Swap x and y everywhere: in the equation and in the note. The note x ≥ 3 becomes y ≥ 3, because y now stands for the old inputs.
3. Solve for y. Undo the outside steps first, in backward order: the number added or subtracted, then the number multiplying, until the squared part stands alone.
4. Take the square root of both sides and write ± in front of the root. Both signs are candidates at this point.
5. Choose the sign by reading the note. If the note says y ≥ h, keep the plus sign. If it says y ≤ h, keep the minus sign.

## Watch Out

Writing the plus root out of habit. The root step always produces ±, and the plus sign is right only when the right half of the parabola was kept. When the restricted domain is x ≤ h, the answer needs the minus sign. To avoid the mistake, carry the domain note through the swap, read it before you choose the sign, and test one number that is not the vertex.

## Diagrams

![The graph of y = √(x − 2) + 3 for x from 0 to 12, solid, beside y = −√(x − 2) + 3, dashed.](./assets/diagrams/finding-the-inverse-of-a-quadratic-on-a-cut-domain-picture-1.svg)

![The graph of y = √(x − 2) + 3 for x from 0 to 12, solid, beside y = −√(x − 2) + 3, dashed.](./assets/diagrams/finding-the-inverse-of-a-quadratic-on-a-cut-domain-picture-2.svg)

![The graph of y = √(x − 2) + 3 for x from 0 to 12, solid, beside y = −√(x − 2) + 3, dashed.](./assets/diagrams/finding-the-inverse-of-a-quadratic-on-a-cut-domain-picture-3.svg)

## Connections

- **Interactive lesson:** [Finding the inverse of a quadratic on a cut domain on Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain.md)
- **Previous in unit:** [Why a quadratic needs its domain cut to have an inverse](./why-a-quadratic-needs-its-domain-cut-to-have-an-inverse.md)
- **Next in unit:** [Inverses of other polynomials](./inverses-of-other-polynomials.md)
- **Builds on:** [Finding the inverse of a formula by swapping and solving](../../college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md) — Swapping x and y and solving for y
- **Builds on:** [Why a quadratic needs its domain cut to have an inverse](../../college-algebra/inverses-and-radical-functions/why-a-quadratic-needs-its-domain-cut-to-have-an-inverse.md) — Carrying the cut domain into the swap
- **Builds on:** [Domain and range trade places](../../college-algebra/inverse-functions/domain-and-range-trade-places.md) — Trading domain and range between the function and its inverse
