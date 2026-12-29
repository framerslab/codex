---
id: 2f269ac1-3ad5-5852-b827-644e49a1cf6e
slug: dividing-by-a-divisor-of-degree-two
title: Dividing by a divisor of degree two
summary: '**The big picture.** Divide by a quadratic expression using long division.'
extractiveSummary: '**The big picture.** Divide by a quadratic expression using long division.'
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
  - college-algebra/dividing-polynomials/synthetic-division-by-x-c
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/dividing-polynomials/what-a-zero-remainder-means
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Dividing by a divisor of degree two

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Dividing polynomials on [Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture.** Divide by a quadratic expression using long division. The remainder must have lower degree than the divisor, so it can contain x. After the synthetic shortcut, return to the full terms here; next, use a zero remainder to identify factors.

## Core Rule

Use long division for a quadratic divisor. Stop when all terms are down and the remainder is zero or has degree below two. The remainder may be mx + n, a constant or zero.

## Key Steps

1. Use the quadratic-divisor rule to choose long division for (2x³ + 5x² + x + 4) ÷ (x² + x − 2). Both polynomials have every power in descending order, so no zero placeholders are needed.
2. Use the leading-term division rule: 2x³ ÷ x² = 2x. Write 2x in the quotient because its product with x² cancels the cubic term.
3. Use the distributive rule to multiply the whole divisor: 2x(x² + x − 2) = 2x³ + 2x² − 4x. Every divisor term must be included.
4. Use the subtraction rule on the whole row: (2x³ + 5x² + x) − (2x³ + 2x² − 4x) = 3x² + 5x. In particular, x − (−4x) = 5x. Bring down +4 to include the last dividend term.
5. Apply the degree rule: 3x² + 5x + 4 has the same degree as the divisor, so divide again. Use 3x² ÷ x² = 3 and multiply 3(x² + x − 2) = 3x² + 3x − 6 to cancel the next highest power.

## Watch Out

Wrong: subtract only two terms of a three-term product. Right: change all three signs, then add.

## Diagrams

![The linear remainder 2x + 10 completes the dividend.](./assets/diagrams/dividing-by-a-divisor-of-degree-two-picture-1.svg)

## Connections

- **Interactive lesson:** [Dividing by a divisor of degree two on Quarry School](https://quarry.school/courses/college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/dividing-polynomials/dividing-by-a-divisor-of-degree-two.md)
- **Previous in unit:** [Synthetic division by x - c](./synthetic-division-by-x-c.md)
- **Next in unit:** [What a zero remainder means](./what-a-zero-remainder-means.md)
- **Builds on:** [Polynomial long division](../../college-algebra/dividing-polynomials/polynomial-long-division.md) — Using long division, since the shortcut table does not fit a quadratic divisor
- **Builds on:** [Dividend = divisor times quotient plus remainder](../../college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md) — Allowing a remainder of lower degree than the divisor
- **Builds on:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Knowing the synthetic table fits only a linear divisor, so a divisor of degree two needs long division
