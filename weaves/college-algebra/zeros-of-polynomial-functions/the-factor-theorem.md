---
id: 76112ceb-fc48-54fa-8531-48063e9caa7c
slug: the-factor-theorem
title: The Factor Theorem
summary: '**The big picture:** Use a zero remainder to confirm a factor and reduce the polynomial.'
extractiveSummary: '**The big picture:** Use a zero remainder to confirm a factor and reduce the polynomial.'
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
  - college-algebra/zeros-of-polynomial-functions/the-remainder-theorem
  - college-algebra/dividing-polynomials/what-a-zero-remainder-means
  - college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem
  - college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step
  - college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The Factor Theorem

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-factor-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Use a zero remainder to confirm a factor and reduce the polynomial. The Remainder Theorem gave the output; the Factor Theorem explains what an output of zero means. Next, learn which inputs are worth testing.

## Core Rule

**Factor Theorem.** For a polynomial f(x) and a number c: x − c is a factor of f(x) exactly when f(c) = 0. When that happens, f(x) = (x − c)·q(x), where q(x) is the quotient from dividing f(x) by x − c.

## Key Steps

1. For f(x) = x³ − 2x² − 19x + 20, test x − 5. Set x − 5 = 0 to get c = 5, the input the Factor Theorem requires.
2. Use coefficients 1, −2, −19, 20. Synthetic division keeps one entry per power. Bring down 1, then multiply by 5 and add: −2 + 5 = 3, −19 + 15 = −4, and 20 − 20 = 0.
3. The Remainder Theorem gives f(5) = 0. The Factor Theorem therefore confirms x − 5 as a factor. Read the other entries one degree lower to get f(x) = (x − 5)(x² + 3x − 4).
4. Factor the quadratic using two numbers with product −4 and sum 3: 4 and −1. The product-and-sum rule gives x² + 3x − 4 = (x + 4)(x − 1), so keep all factors: f(x) = (x − 5)(x + 4)(x − 1).
5. Check by expanding the factors to recover x³ − 2x² − 19x + 20; the distributive rule verifies the whole polynomial. Also substitute x = 2: both forms give −18, as the worked example shows.

## Watch Out

Wrong: turn the zero c into x + c. Right: use x − c and substitute c to check.

## Connections

- **Interactive lesson:** [The Factor Theorem on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-factor-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md)
- **Previous in unit:** [The Remainder Theorem](./the-remainder-theorem.md)
- **Next in unit:** [The Rational Zero Theorem](./the-rational-zero-theorem.md)
- **Builds on:** [The Remainder Theorem](../../college-algebra/zeros-of-polynomial-functions/the-remainder-theorem.md) — Reading f(c) as the remainder of division by x − c
- **Builds on:** [What a zero remainder means](../../college-algebra/dividing-polynomials/what-a-zero-remainder-means.md) — Reading a zero remainder as an exact factor
- **Builds on:** [Zeros from the factored form](../../college-algebra/graphs-of-polynomial-functions/zeros-from-the-factored-form.md) — Setting a linear factor equal to zero to find its zero c
- **Comes back in:** [The Rational Zero Theorem](../../college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem.md) — Turning a zero remainder into a linear factor to finish factoring
- **Comes back in:** [Finding every zero, step by step](../../college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md) — Splitting off a factor once a zero is found
- **Comes back in:** [Building a polynomial from its zeros](../../college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros.md) — Turning each zero c into a factor x − c
