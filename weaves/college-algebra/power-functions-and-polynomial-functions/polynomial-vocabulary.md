---
id: 7db1f6b6-c16d-5a0d-b884-c14e186fabbd
slug: polynomial-vocabulary
title: Polynomial vocabulary
summary: A polynomial is a sum of terms a·x^{n} with real coefficients and whole-number powers; after
  combining like terms, its degree is the highest power left, unless the simplified polynomial is 0, and
  standard form lists...
extractiveSummary: A polynomial is a sum of terms a·x^{n} with real coefficients and whole-number powers;
  after combining like terms, its degree is the highest power left, unless the simplified polynomial is
  0, and standard form lists...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - power-functions-and-polynomial-functions
tags:
- college-algebra
- mathematics
- power-functions-and-polynomial-functions
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-power-function
  - college-algebra/power-functions-and-polynomial-functions/power-functions
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term
  - college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial
  - college-algebra/power-functions-and-polynomial-functions/turning-points
  - college-algebra/dividing-polynomials/polynomial-long-division
  - college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder
  - college-algebra/dividing-polynomials/synthetic-division-by-x-c
  - college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem
  - college-algebra/rational-functions/the-domain-of-a-rational-function
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
  - college-algebra/inverses-and-radical-functions/inverses-of-other-polynomials
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Polynomial vocabulary

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary/) (College Algebra → Power functions and polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md).

## The Idea

A polynomial is a sum of terms a·x^{n} with real coefficients and whole-number powers; after combining like terms, its degree is the highest power left, unless the simplified polynomial is 0, and standard form lists powers from highest to lowest.

## The Rule

- A polynomial is a sum of terms a·x^{n}: each coefficient a is a real number, and each power n is a whole number.
- After expanding and combining like terms, the degree is the highest power with a nonzero coefficient; that term is the leading term, and its coefficient is the leading coefficient. If the simplified polynomial is 0, it has no degree.
- Standard form lists the terms from the highest power to the lowest.

## How It Works

1. Simplify by expanding and combining like terms, keeping the same allowed inputs. Check that the formula is defined for every real x, with whole-number powers and real coefficients. If it cannot be written that way, it is not a polynomial and has no degree or leading term: stop.
2. List the terms, keeping each minus sign with its term, and read each signed coefficient, including a hidden 1 or −1: −x has coefficient −1.
3. Find the highest power with a nonzero coefficient: that is the degree. If the simplified polynomial is 0, it has no degree, leading term or leading coefficient: stop.
4. Name the leading term and the leading coefficient, sign included.
5. Write the terms from highest power to lowest, each with its sign, and check that none is lost.

## Worked Example

**Question:** For g(x) = 4x² − 9 + 3x^{5} − x, list the terms, give the degree, the leading term and the leading coefficient, and write g in standard form.

1. Terms: 4x², −9, 3x^{5} and −x, with coefficients 4, −9, 3 and −1.
2. The highest power is 5, so the degree is 5.
3. Leading term: 3x^{5}. Leading coefficient: 3.
4. Standard form: g(x) = 3x^{5} + 4x² − x − 9
5. Check x = 2: both orders give 101.

**Answer:** Terms 4x², −9, 3x^{5} and −x; degree 5; leading term 3x^{5}; leading coefficient 3; g(x) = 3x^{5} + 4x² − x − 9.

## Watch Out

Taking the first term on the page as the leading term, or the biggest number as the leading coefficient. In 5 + 2x − 3x^{4}, the leading term is −3x^{4}, and the leading coefficient is −3. Combine like terms first, then find the highest power.

## Quick Check

**Check:** What is the degree of 7 − x + 2x³?

- 3
- 7
- 1
- 2

**Answer:** 3

**Why:** The highest power of x with a nonzero coefficient is 3, in 2x³.

## Spoken Summary

A polynomial is a sum of terms, each a number times a whole-number power of x. The number in front of a term is its coefficient. After you combine like terms, the degree is the highest power left. If the simplified polynomial is zero, there is no degree at all. Otherwise, the term with that power is the leading term. Its number is the leading coefficient, sign included. The leading term is not always written first. In four x squared minus nine plus three x to the fifth minus x, the highest power is five, so the leading term is three x to the fifth.

## Connections

- **Interactive lesson:** [Polynomial vocabulary on Quarry School](https://quarry.school/courses/college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md)
- **Previous in unit:** [End behavior of a power function](./end-behavior-of-a-power-function.md)
- **Next in unit:** [End behavior of a polynomial comes from its leading term](./end-behavior-of-a-polynomial-comes-from-its-leading-term.md)
- **Builds on:** [Power functions](../../college-algebra/power-functions-and-polynomial-functions/power-functions.md) — Building a polynomial as a sum of power functions kx^{p}
- **Comes back in:** [End behavior of a polynomial comes from its leading term](../../college-algebra/power-functions-and-polynomial-functions/end-behavior-of-a-polynomial-comes-from-its-leading-term.md) — Finding the degree and the leading term
- **Comes back in:** [Intercepts of a polynomial](../../college-algebra/power-functions-and-polynomial-functions/intercepts-of-a-polynomial.md) — Reading f(0) as the constant term
- **Comes back in:** [Turning points](../../college-algebra/power-functions-and-polynomial-functions/turning-points.md) — Using the degree to bound the number of turns
- **Comes back in:** [Polynomial long division](../../college-algebra/dividing-polynomials/polynomial-long-division.md) — Comparing degrees and dividing leading terms
- **Comes back in:** [Dividend = divisor times quotient plus remainder](../../college-algebra/dividing-polynomials/dividend-divisor-times-quotient-plus-remainder.md) — Checking that the remainder has lower degree than the divisor
- **Comes back in:** [Synthetic division by x - c](../../college-algebra/dividing-polynomials/synthetic-division-by-x-c.md) — Listing coefficients in descending powers with zeros for missing powers
- **Comes back in:** [The Rational Zero Theorem](../../college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem.md) — Naming the constant term and the leading coefficient
- **Comes back in:** [The domain of a rational function](../../college-algebra/rational-functions/the-domain-of-a-rational-function.md) — Reading the top and bottom of the fraction as polynomials
