---
id: ed6a8d6f-1277-5f59-b6a3-6d882b6b011f
slug: the-remainder-theorem
title: The Remainder Theorem
summary: '**The big picture:** Find a polynomial’s output by reading a division remainder.'
extractiveSummary: '**The big picture:** Find a polynomial’s output by reading a division remainder.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - zeros-of-polynomial-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- zeros-of-polynomial-functions
relationships:
  prerequisites: &id001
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

# The Remainder Theorem

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-remainder-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-remainder-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Find a polynomial’s output by reading a division remainder. The input that makes the divisor zero gives that remainder. This builds on polynomial division and leads to the Factor Theorem’s test for a factor.

## Core Rule

**Remainder Theorem**: if a polynomial f(x) is divided by x − c, the remainder is f(c).

In symbols, for any number c: f(x) = (x − c) · q(x) + r, and r = f(c).

## Key Steps

1. For f(x) = 2x³ − 5x² + x − 4, find f(3). By the Remainder Theorem, use the divisor x − 3 and c = 3: the output equals the remainder.
2. Write 2, −5, 1, −4 in descending powers. Synthetic division needs a place for every power so the columns line up; here none is missing.
3. Bring down 2. Follow the synthetic division rule, multiply by 3 then add: −5 + 6 = 1, then 1 + 3 = 4, then −4 + 12 = 8. Each new bottom entry supplies the next multiplication.
4. Read the last entry as the remainder. The Remainder Theorem gives f(3) = 8; the other entries give the quotient 2x² + x + 4.
5. Check by substitution into the original: 2·3³ − 5·3² + 3 − 4 = 54 − 45 + 3 − 4 = 8. Substitution and division must agree because both compute f(3).

## Watch Out

Wrong: divide by x + 6 with c = 6. Right: set x + 6 = 0, so c = −6.

## Diagrams

![The graph of y = (x − 1)³ + 2 for x from −1.5 to 3.5.](./assets/diagrams/the-remainder-theorem-picture-1.svg)

## Connections

- **Interactive lesson:** [The Remainder Theorem on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-remainder-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-remainder-theorem.md)
- **Next in unit:** [The Factor Theorem](./the-factor-theorem.md)
- **Builds on:** [Dividend = divisor times quotient plus remainder](../../college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md) — Writing the division as dividend = divisor × quotient + remainder
- **Builds on:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Reading the remainder as the last entry of synthetic division
- **Comes back in:** [The Factor Theorem](../../college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md) — Reading f(c) as the remainder of division by x − c
