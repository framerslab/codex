---
id: 9b942688-1c3a-51b1-af94-ef6e3cd6adfc
slug: finding-every-zero-step-by-step
title: Finding every zero, step by step
summary: '**The big picture:** Find zeros by testing candidates and solving the smaller polynomial left
  after division.'
extractiveSummary: '**The big picture:** Find zeros by testing candidates and solving the smaller polynomial
  left after division.'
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
  - college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem
  - college-algebra/zeros-of-polynomial-functions/the-factor-theorem
  - college-algebra/dividing-polynomials/synthetic-division-by-x-c
  - college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Finding every zero, step by step

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Find zeros by testing candidates and solving the smaller polynomial left after division. Keep each zero you find. This combines the candidate list with the Factor Theorem; the next lesson explains how to count all zeros, including complex ones.

## Core Rule

If c is a zero of f, then f(x) = (x − c)·q(x), and the zeros of f are c together with the zeros of the quotient q(x). Take f with integer coefficients and a nonzero constant term (if the constant term is 0, factor out x and work with what is left). Every rational zero of a quotient is also a rational zero of f, so keep testing the same candidates ±[[factor of the constant term|factor of the leading coefficient]] of f on each quotient. When the quotient is a quadratic, the quadratic formula gives its last two zeros. If no candidate is a zero of a quotient of degree 3 or more, that quotient has no rational zero, and its zeros need another method.

## Key Steps

1. For f(x) = x³ − 8x + 8, write coefficients 1, 0, −8, 8. Synthetic division needs the zero placeholder for x². The nonzero constant 8 means x is not a factor.
2. Use the Rational Zero Theorem to list ±1, ±2, ±4, ±8: factors of the constant 8 over factors of the leading coefficient 1. Every rational zero must be on this list.
3. Test by substitution: f(1) = 1 and f(−1) = 15. Neither output is 0, so neither input is a zero. By the Factor Theorem, neither x − 1 nor x + 1 is a factor.
4. Test 2 by synthetic division. Bring down 1; multiply by 2 and add to get 0 + 2 = 2, −8 + 4 = −4, and 8 − 8 = 0. The Remainder Theorem gives f(2) = 0, and the Factor Theorem gives f(x) = (x − 2)(x² + 2x − 4).
5. Set the quadratic factor equal to zero. The zero-product rule says each factor can supply zeros. Use the quadratic formula with a = 1, b = 2, c = −4: x = [[−2 ± √{20}|2]] = −1 ± √{5}. It solves the remaining factor without more candidate tests.

## Watch Out

Wrong: keep testing the original polynomial. Right: test the quotient and keep every zero already found.

## Diagrams

![A table of the inputs x and the outputs f(x): −8 gives −440, −4 gives −24, −2 gives 16, −1 gives 15, 1 gives 1, 2 gives 0, 4 gives 40 and 8 gives 456.](./assets/diagrams/finding-every-zero-step-by-step-picture-1.svg)

## Connections

- **Interactive lesson:** [Finding every zero, step by step on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md)
- **Previous in unit:** [The Rational Zero Theorem](./the-rational-zero-theorem.md)
- **Next in unit:** [The Fundamental Theorem of Algebra and complex conjugate pairs](./the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md)
- **Builds on:** [The Rational Zero Theorem](../../college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem.md) — Listing the rational candidates
- **Builds on:** [The Factor Theorem](../../college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md) — Splitting off a factor once a zero is found
- **Builds on:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Dividing by x − c with synthetic division, zero placeholders included
- **Builds on:** [The intercepts and what the discriminant says](../../college-algebra/quadratic-functions/the-intercepts-and-what-the-discriminant-says.md) — Solving the quadratic quotient with the quadratic formula
- **Comes back in:** [The Fundamental Theorem of Algebra and complex conjugate pairs](../../college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md) — Dividing out each zero found to lower the degree, as in the step-by-step zero search
