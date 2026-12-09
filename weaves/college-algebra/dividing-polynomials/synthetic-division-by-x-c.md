---
id: 91885546-403e-5022-859e-c3d58160975e
slug: synthetic-division-by-x-c
title: Synthetic division by x - c
summary: '**The big picture.** Divide faster when the divisor has the form x − c.'
extractiveSummary: '**The big picture.** Divide faster when the divisor has the form x − c.'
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
  - college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two
  - college-algebra/dividing-polynomials/what-a-zero-remainder-means
  - college-algebra/zeros-of-polynomial-functions/the-remainder-theorem
  - college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Synthetic division by x - c

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Dividing polynomials on [Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/synthetic-division-by-x-c/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/synthetic-division-by-x-c.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture.** Divide faster when the divisor has the form x − c. The coefficient table keeps the same cancellations as long division. Check it with the previous lesson’s multiplication identity; the next lesson returns to long division for quadratic divisors.

## Core Rule

This short table works for a divisor of the form x − c. Write c in a box and the coefficients of the dividend in a row, in descending powers, with 0 for every missing power. Bring down the first coefficient. Then repeat: multiply the newest bottom number by c, write the product under the next coefficient, and add the column. The last bottom number is the remainder. The numbers before it are the coefficients of the quotient, whose degree is one less than the degree of the dividend when the dividend has degree 1 or more.

## Key Steps

1. Use the x − c rule: the divisor x − 3 has c = 3. Put 3 in the box: x = 3 makes the divisor zero, since 3 − 3 = 0. Its x coefficient is 1, so the quotient needs no scaling.
2. Use the coefficient-order rule: write 2, −7, 4, 5 for 2x³ − 7x² + 4x + 5. Every power is present, so no zero is needed; each column keeps its power of x.
3. Use the bring-down rule: put 2 below the first coefficient. The leading coefficient stays 2 because the divisor starts with 1x.
4. Use multiply, then add: 2 × 3 = 6; write 6 under −7 and add −7 + 6 = −1. This produces the next quotient coefficient by the table’s rule.
5. Repeat multiply, then add with the newest bottom number: (−1) × 3 = −3; write −3 under 4 and add 4 − 3 = 1. Advancing one column gives the next quotient coefficient.

## Watch Out

Wrong: omit a missing power from the coefficient row. Right: write a zero in that place before starting.

## Connections

- **Interactive lesson:** [Synthetic division by x - c on Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/synthetic-division-by-x-c/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/synthetic-division-by-x-c.md)
- **Previous in unit:** [Dividend = divisor times quotient plus remainder](./dividend-divisor-times-quotient-plus-remainder.md)
- **Next in unit:** [Dividing by a divisor of degree two](./dividing-by-a-divisor-of-degree-two.md)
- **Builds on:** [Polynomial long division](../../college-algebra/dividing-polynomials/polynomial-long-division.md) — Doing the same cancellations as long division in a shorter table
- **Builds on:** [Dividend = divisor times quotient plus remainder](../../college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md) — Checking the result with dividend = divisor × quotient + remainder
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Listing coefficients in descending powers with zeros for missing powers
- **Comes back in:** [Dividing by a divisor of degree two](../../college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two.md) — Knowing the synthetic table fits only a linear divisor, so a divisor of degree two needs long division
- **Comes back in:** [What a zero remainder means](../../college-algebra/dividing-polynomials/what-a-zero-remainder-means.md) — Testing a proposed factor x − c by synthetic division
- **Comes back in:** [The Remainder Theorem](../../college-algebra/zeros-of-polynomial-functions/the-remainder-theorem.md) — Reading the remainder as the last entry of synthetic division
- **Comes back in:** [Finding every zero, step by step](../../college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md) — Dividing by x − c with synthetic division, zero placeholders included
