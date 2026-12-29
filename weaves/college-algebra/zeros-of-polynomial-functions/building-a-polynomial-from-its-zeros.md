---
id: c2202386-7ed5-59cc-b8ab-925154fb1f10
slug: building-a-polynomial-from-its-zeros
title: Building a polynomial from its zeros
summary: '**The big picture:** Build a polynomial by turning each zero into a factor.'
extractiveSummary: '**The big picture:** Build a polynomial by turning each zero into a factor.'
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
  - college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs
  - college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers
  - college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Building a polynomial from its zeros

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Build a polynomial by turning each zero into a factor. Use the conjugate pairs from the previous lesson, then use a given point to find the multiplier. The final lesson checks possible positive and negative zero counts from the coefficient signs.

## Core Rule

A polynomial of degree n whose zeros are exactly c_{1}, c_{2}, ..., c_{n}, each listed as often as its multiplicity, has the form f(x) = a(x − c_{1})(x − c_{2}) ... (x − c_{n}), where a is any nonzero number. With real coefficients, a complex conjugate pair p + qi and p − qi contributes the factor (x − p)² + q². A point (x_{0}, y_{0}) on the graph that is not a zero fixes a: solve y_{0} = a(x_{0} − c_{1})(x_{0} − c_{2}) ... (x_{0} − c_{n}).

## Key Steps

1. Build the degree 3 polynomial with real coefficients, zeros 3 and 1 + 2i, and point (0, −30). The complex conjugate pairs rule adds 1 − 2i; the three zeros fill the required degree.
2. Use the Factor Theorem to turn zero 3 into x − 3. For the pair, use the conjugate-factor rule: (x − 1)² + 2² = x² − 2x + 5. Multiplying conjugates removes i because i² = −1.
3. Write f(x) = a(x − 3)(x² − 2x + 5), with a nonzero. The linear factorization rule allows this multiplier because multiplying by a nonzero number preserves the zeros.
4. Use the given point to substitute x = 0 and f(x) = −30: −30 = a(−3)(5) = −15a. Divide both sides by −15 to get a = 2. The point fixes the multiplier left open by the zeros.
5. Give the factored form 2(x − 3)(x² − 2x + 5). The question also asks for standard form, so distribute and collect like powers: f(x) = 2x³ − 10x² + 22x − 30.

## Watch Out

Wrong: assume the multiplier is one. Right: use the given point to find it.

## Diagrams

![The graph of y = −2(x + 1)² + 8 for x from −5 to 3, solid, beside y = (x + 1)² − 4, dashed.](./assets/diagrams/building-a-polynomial-from-its-zeros-picture-1.svg)

## Connections

- **Interactive lesson:** [Building a polynomial from its zeros on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros.md)
- **Previous in unit:** [The Fundamental Theorem of Algebra and complex conjugate pairs](./the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md)
- **Next in unit:** [Descartes' Rule of Signs](./descartes-rule-of-signs.md)
- **Builds on:** [The Factor Theorem](../../college-algebra/zeros-of-polynomial-functions/the-factor-theorem.md) — Turning each zero c into a factor x − c
- **Builds on:** [The Fundamental Theorem of Algebra and complex conjugate pairs](../../college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md) — Adding the conjugate partner of a nonreal zero
- **Builds on:** [The conjugate and dividing complex numbers](../../college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers.md) — Multiplying conjugate factors to get real coefficients
- **Builds on:** [Writing a formula from a graph](../../college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph.md) — Using a point off the x-axis to find the multiplier
