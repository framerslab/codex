---
id: 1dc0c6cc-c573-551b-b09b-dfb4c9dfb1a1
slug: inverses-of-other-polynomials
title: Inverses of other polynomials
summary: A polynomial is a sum of terms such as 2x³ or −5, where x carries whole-number powers.
extractiveSummary: A polynomial is a sum of terms such as 2x³ or −5, where x carries whole-number powers.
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
  - college-algebra/inverses-and-radical-functions/finding-the-inverse-of-a-quadratic-on-a-cut-domain
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  - college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test
  - college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/inverses-and-radical-functions/radical-functions-and-their-domains
  - college-algebra/exponential-functions/find-the-equation-from-two-points
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Inverses of other polynomials

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Inverses and radical functions on [Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A polynomial is a sum of terms such as 2x³ or −5, where x carries whole-number powers. A cubic is a polynomial whose highest power is x³, and x³ means x · x · x. Picture a coat check. Squaring is a careless coat check: 3 and −3 both get ticket 9, so the ticket cannot say whose coat it is. Cubing is a careful one: 3 gets ticket 27 and −3 gets ticket −27. Every ticket points back to one person. So a cubic such as x³ + 4 has an inverse function on its whole domain, and nothing has to be cut. Reading a ticket back is the cube root: ∛27 = 3 because 3 · 3 · 3 = 27.

## Core Rule

A cubic of the form f(x) = a(x − h)³ + k, with a ≠ 0, is a one-to-one function on all real numbers, so it has an inverse function with no restricted domain. To find it: write y = f(x), swap x and y, and solve for y, using a cube root to undo the cube. A cube root has one value and takes no ± sign. The result is f^{−1}(x) = ∛([[x − k|a]]) + h, with domain (−∞, ∞) and range (−∞, ∞).

## Key Steps

1. Look at the shape. If x appears once, inside a single cube, the function is x³ shifted, stretched or flipped. It is one-to-one and needs no cut.
2. Write y in place of f(x).
3. Swap x and y. The equation now describes the inverse.
4. Undo whatever sits outside the cube, last thing done first: move an added or subtracted number to the other side, then divide or multiply away the number in front.
5. With the cube alone on its side, take the cube root of both sides. Write no ± sign.

## Watch Out

The most common mistake is carrying square root habits into cube roots: writing ± in front of the cube root, or cutting the domain as if the cubic were a parabola. A cube root has one value. ∛8 is 2 only, because (−2)³ is −8 and not 8. Before writing ±, ask whether the power being undone is even or odd. Only an even power loses the sign.

## Diagrams

![The graph of y = x³ for x from −2.5 to 2.5.](./assets/diagrams/inverses-of-other-polynomials-picture-1.svg)

## Connections

- **Interactive lesson:** [Inverses of other polynomials on Quarry School](https://quarry.school/courses/college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials.md)
- **Previous in unit:** [Finding the inverse of a quadratic on a cut domain](./finding-the-inverse-of-a-quadratic-on-a-cut-domain.md)
- **Next in unit:** [Radical functions and their domains](./radical-functions-and-their-domains.md)
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Reading a cubic as a polynomial with highest power 3
- **Builds on:** [One-to-one functions and the horizontal line test](../../college-algebra/inverse-functions/one-to-one-functions-and-the-horizontal-line-test.md) — Showing the cubic is one-to-one with the horizontal line test
- **Builds on:** [Finding the inverse of a formula by swapping and solving](../../college-algebra/inverse-functions/finding-the-inverse-of-a-formula-by-swapping-and-solving.md) — Swapping x and y and solving for y
- **Comes back in:** [Find the equation from two points](../../college-algebra/exponential-functions/find-the-equation-from-two-points.md) — Undoing a cube with a cube root
