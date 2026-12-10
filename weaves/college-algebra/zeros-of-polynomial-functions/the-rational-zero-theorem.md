---
id: 10916f4e-52d2-59e8-a9f6-feb542cf39da
slug: the-rational-zero-theorem
title: The Rational Zero Theorem
summary: '**The big picture:** Make a complete list of possible rational zeros, which are whole numbers
  or fractions.'
extractiveSummary: '**The big picture:** Make a complete list of possible rational zeros, which are whole
  numbers or fractions.'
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
  - college-algebra/zeros-of-polynomial-functions/the-factor-theorem
  - college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The Rational Zero Theorem

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Make a complete list of possible rational zeros, which are whole numbers or fractions. The Factor Theorem tests a candidate; this theorem supplies the candidates. The next lesson turns that list into a search for actual zeros.

## Core Rule

Let f(x) = a_{n}x^{n} + ... + a_{1}x + a_{0}, where every coefficient is an integer, a_{n} ≠ 0 and a_{0} ≠ 0. If [[p|q]] is a rational zero of f written in lowest terms, then p is a factor of the constant term a_{0} and q is a factor of the leading coefficient a_{n}. So every rational zero is on the list ± [[factor of a_{0}|factor of a_{n}]].

## Key Steps

1. For f(x) = 2x³ + 3x² − 8x + 3, check the Rational Zero Theorem’s conditions: the coefficients are integers and the constant 3 is nonzero. These conditions let us list every rational candidate.
2. List the positive factors of the constant 3: 1 and 3. The Rational Zero Theorem puts these in the numerator because a reduced rational zero’s numerator divides the constant.
3. List the positive factors of the leading coefficient 2: 1 and 2. The same theorem puts these in the denominator because a reduced rational zero’s denominator divides the leading coefficient.
4. Pair every numerator with every denominator: [[1|1]], [[3|1]], [[1|2]], [[3|2]]. Reduce fractions and remove duplicates, because different fractions can name the same input. Here the distinct values are 1, 3, [[1|2]], [[3|2]].
5. Include both signs: ±1, ±3, ±[[1|2]], ±[[3|2]]. The theorem allows positive and negative rational zeros. Report these as candidates, since the Factor Theorem requires an output of zero before any candidate becomes a zero.

## Watch Out

Wrong: leading factors over constant factors. Right: constant factors over leading factors.

## Connections

- **Interactive lesson:** [The Rational Zero Theorem on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-rational-zero-theorem.md)
- **Previous in unit:** [The Factor Theorem](./the-factor-theorem.md)
- **Next in unit:** [Finding every zero, step by step](./finding-every-zero-step-by-step.md)
- **Builds on:** [The Factor Theorem](../../college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md) — Turning a zero remainder into a linear factor to finish factoring
- **Builds on:** [Polynomial vocabulary](../../college-algebra/power-functions-and-polynomial-functions/polynomial-vocabulary.md) — Naming the constant term and the leading coefficient
- **Comes back in:** [Finding every zero, step by step](../../college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md) — Listing the rational candidates
