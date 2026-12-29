---
id: 4fd3ea91-e9a9-5e41-93b9-69bfd1854f7d
slug: polynomial-long-division
title: Polynomial long division
summary: '**The big picture.** Use long division to find a polynomial quotient and remainder.'
extractiveSummary: '**The big picture.** Use long division to find a polynomial quotient and remainder.'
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
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder
  - college-algebra/dividing-polynomials/synthetic-division-by-x-c
  - college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Polynomial long division

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Dividing polynomials on [Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/polynomial-long-division/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/polynomial-long-division.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture.** Use long division to find a polynomial quotient and remainder. Each round multiplies the divisor and subtracts to cancel the highest power. Repeat until the remainder has lower degree than the divisor. Next, use the quotient and remainder to check your division.

## Core Rule

Divide, multiply, subtract, bring down. Write powers in descending order with zero placeholders. Stop only when every term is down and the remainder is zero or has lower degree than the divisor.

## Key Steps

1. Use the descending-powers rule to line up 2x² − 5x − 1 and x − 3. Every power is present, so no zero placeholder is needed; matching powers keeps subtraction in the right columns.
2. Use the divide step: 2x² ÷ x = 2x. Write 2x in the quotient because multiplying x by 2x will cancel the dividend’s highest power.
3. Use the multiply step on the whole divisor: 2x(x − 3) = 2x² − 6x. The distributive rule includes both terms because the quotient counts copies of the whole divisor.
4. Use the subtract step: (2x² − 5x) − (2x² − 6x) = x. Change both signs in the row being subtracted; −5x + 6x = x. Bring down −1 to use the next dividend term, giving x − 1.
5. Repeat divide, multiply, subtract: x ÷ x = 1, so add 1 to the quotient. Multiply 1(x − 3) = x − 3. Subtract (x − 1) − (x − 3) = 2 because −1 + 3 = 2.

## Watch Out

Wrong: change only the first sign when subtracting a row. Right: change every sign, then add.

## Diagrams

![Dividing the area x² + 5x + 6 by the side x + 2 gives the other side x + 3.](./assets/diagrams/polynomial-long-division-picture-1.svg)

## Connections

- **Interactive lesson:** [Polynomial long division on Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/polynomial-long-division/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/polynomial-long-division.md)
- **Next in unit:** [Dividend = divisor times quotient plus remainder](./dividend-divisor-times-quotient-plus-remainder.md)
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Comparing degrees and dividing leading terms
- **Comes back in:** [Dividend = divisor times quotient plus remainder](../../college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md) — Reading the quotient and remainder that long division produces
- **Comes back in:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Doing the same cancellations as long division in a shorter table
- **Comes back in:** [Dividing by a divisor of degree two](../../college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two.md) — Using long division, since the shortcut table does not fit a quadratic divisor
- **Comes back in:** [Horizontal and slant asymptotes](../../college-algebra/rational-functions/horizontal-and-slant-asymptotes.md) — Dividing top by bottom to find the slant line
