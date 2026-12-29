---
id: 8b48a4e3-9e63-5a00-990b-6b2273248758
slug: what-a-zero-remainder-means
title: What a zero remainder means
summary: '**The big picture.** Use division to decide whether an expression is a factor.'
extractiveSummary: '**The big picture.** Use division to decide whether an expression is a factor.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - dividing-polynomials
tags:
- college-algebra
- distilled-summary
- dividing-polynomials
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two
  - college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder
  - college-algebra/dividing-polynomials/synthetic-division-by-x-c
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/the-factor-theorem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# What a zero remainder means

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Dividing polynomials on [Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/what-a-zero-remainder-means/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/what-a-zero-remainder-means.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture.** Use division to decide whether an expression is a factor. A zero remainder means the divisor fits exactly. Build on the earlier division methods, then factor the quotient further. These factors prepare you to find zeros of polynomial functions in the next unit.

## Core Rule

If a division gives remainder 0, the divisor is a factor of the dividend, and dividend = divisor × quotient. If the remainder is not 0, the divisor is not a factor. For a divisor x − c, with P(x) standing for the dividend and Q(x) for the quotient: remainder 0 means P(x) = (x − c) · Q(x).

## Key Steps

1. Use the synthetic-division rule to test the proposed factor x − 4 of x³ + 3x² − 18x − 40. Put 4 in the box: x = 4 makes the divisor zero, since 4 − 4 = 0. Write the complete coefficient row 1, 3, −18, −40.
2. Use bring down, multiply, add: bring down 1, multiply 1 × 4 = 4, and add 3 + 4 = 7. This starts the quotient row one power below the cubic dividend.
3. Repeat multiply, add: 7 × 4 = 28 and −18 + 28 = 10; then 10 × 4 = 40 and −40 + 40 = 0. Using each newest bottom number gives the bottom row 1, 7, 10, 0.
4. Use the zero-remainder rule: the last entry is 0, so x − 4 is a factor. The other entries give quotient x² + 7x + 10. Write x³ + 3x² − 18x − 40 = (x − 4)(x² + 7x + 10) because the division identity has no leftover term.
5. Use the quadratic factoring rule: find two numbers whose product is 10 and whose sum is 7. They are 2 and 5, so x² + 7x + 10 = (x + 2)(x + 5). Keep the original divisor to get (x − 4)(x + 2)(x + 5); every factor is linear.

## Watch Out

Wrong: give only the factored quotient. Right: include the divisor too, so the product rebuilds the original polynomial.

## Diagrams

![Notice that a zero remainder means the divisor and the quotient are the two sides of a rectangle that the dividend fills exactly.](./assets/diagrams/what-a-zero-remainder-means-picture-1.svg)

## Connections

- **Interactive lesson:** [What a zero remainder means on Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/what-a-zero-remainder-means/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/what-a-zero-remainder-means.md)
- **Previous in unit:** [Dividing by a divisor of degree two](./dividing-by-a-divisor-of-degree-two.md)
- **Builds on:** [Dividend = divisor times quotient plus remainder](../../college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md) — Reading dividend = divisor × quotient when the remainder is zero
- **Builds on:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Testing a proposed factor x − c by synthetic division
- **Comes back in:** [The Factor Theorem](../../college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md) — Reading a zero remainder as an exact factor
