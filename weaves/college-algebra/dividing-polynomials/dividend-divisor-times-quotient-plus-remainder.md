---
id: fb108472-beb2-585a-bbcb-4923c7bcb6b6
slug: dividend-divisor-times-quotient-plus-remainder
title: Dividend = divisor times quotient plus remainder
summary: '**The big picture.** Check a division by rebuilding the original polynomial.'
extractiveSummary: '**The big picture.** Check a division by rebuilding the original polynomial.'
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
  - college-algebra/dividing-polynomials/polynomial-long-division
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/dividing-polynomials/synthetic-division-by-x-c
  - college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two
  - college-algebra/dividing-polynomials/what-a-zero-remainder-means
  - college-algebra/zeros-of-polynomial-functions/the-remainder-theorem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Dividend = divisor times quotient plus remainder

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Dividing polynomials on [Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture.** Check a division by rebuilding the original polynomial. Multiply divisor by quotient, then add the remainder. This checks the long division you learned before and the synthetic shortcut you learn next.

## Core Rule

The division algorithm: for a dividend P(x) and a divisor D(x) that is not 0, there is exactly one quotient Q(x) and exactly one remainder R(x) with P(x) = D(x) · Q(x) + R(x), where R(x) is 0 or has a lower degree than D(x). Dividing both sides by D(x) gives the fraction form: [[P(x)|D(x)]] = Q(x) + [[R(x)|D(x)]], wherever D(x) ≠ 0.

## Key Steps

1. Label the pieces in P = D × Q + R: P = 2x³ − 3x² − 8x + 7, D = x − 3, Q = 2x² + 3x + 1, R = 10. These are the reported dividend, divisor, quotient and remainder to check.
2. Use the remainder-degree rule: 10 has degree 0, below the degree 1 of x − 3. This makes 10 an allowed remainder, though the multiplication must also agree.
3. Use the distributive rule to multiply the entire divisor and quotient: (x − 3)(2x² + 3x + 1) = 2x³ + 3x² + x − 6x² − 9x − 3 = 2x³ − 3x² − 8x − 3. Combine like powers so each coefficient can be compared.
4. Use P = D × Q + R to add the remainder: 2x³ − 3x² − 8x − 3 + 10 = 2x³ − 3x² − 8x + 7. Every coefficient matches P, proving the reported division. Write P = (x − 3)(2x² + 3x + 1) + 10.
5. Use the fraction form of the rule by dividing both sides of P = D × Q + R by D: [[2x³ − 3x² − 8x + 7|x − 3]] = 2x² + 3x + 1 + [[10|x − 3]]. Require x ≠ 3 because division by zero is undefined.

## Watch Out

Wrong: check with divisor × quotient alone. Right: add the remainder too, including its sign.

## Diagrams

![The scale balances only when the remainder sits on the right pan beside the product.](./assets/diagrams/dividend-divisor-times-quotient-plus-remainder-picture-1.svg)

## Connections

- **Interactive lesson:** [Dividend = divisor times quotient plus remainder on Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md)
- **Previous in unit:** [Polynomial long division](./polynomial-long-division.md)
- **Next in unit:** [Synthetic division by x - c](./synthetic-division-by-x-c.md)
- **Builds on:** [Polynomial long division](../../college-algebra/dividing-polynomials/polynomial-long-division.md) — Reading the quotient and remainder that long division produces
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Checking that the remainder has lower degree than the divisor
- **Comes back in:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Checking the result with dividend = divisor × quotient + remainder
- **Comes back in:** [Dividing by a divisor of degree two](../../college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two.md) — Allowing a remainder of lower degree than the divisor
- **Comes back in:** [What a zero remainder means](../../college-algebra/dividing-polynomials/what-a-zero-remainder-means.md) — Reading dividend = divisor × quotient when the remainder is zero
- **Comes back in:** [The Remainder Theorem](../../college-algebra/zeros-of-polynomial-functions/the-remainder-theorem.md) — Writing the division as dividend = divisor × quotient + remainder
