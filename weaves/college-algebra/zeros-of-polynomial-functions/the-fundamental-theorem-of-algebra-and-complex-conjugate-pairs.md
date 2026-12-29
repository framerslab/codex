---
id: 925f7886-69fb-5b30-ad04-6a1c10694915
slug: the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs
title: The Fundamental Theorem of Algebra and complex conjugate pairs
summary: '**The big picture:** Use the degree to count all zeros, including repeats.'
extractiveSummary: '**The big picture:** Use the degree to count all zeros, including repeats.'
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
  - college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step
  - college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number
  - college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers
  - college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros
  - college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# The Fundamental Theorem of Algebra and complex conjugate pairs

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Use the degree to count all zeros, including repeats. With real coefficients, each nonreal zero has a partner with the opposite imaginary sign. This completes the search from the previous lesson and prepares you to build a polynomial from its zeros.

## Core Rule

**Fundamental Theorem of Algebra:** every polynomial of degree n ≥ 1 has at least one zero among the complex numbers, so it has exactly n zeros counted with multiplicity; written as a product, f(x) = a_{n}(x − c_{1})(x − c_{2}) ··· (x − c_{n}), where a_{n} is the leading coefficient (the Linear Factorization Theorem).

**Complex conjugate pairs:** if every coefficient of f is real and a + bi with b ≠ 0 is a zero, then its conjugate a − bi is also a zero.

## Key Steps

1. For f(x) = 2x³ − 3x² + 8x + 5 with given zero 1 + 2i, read degree 3. The Fundamental Theorem of Algebra gives 3 zeros counted with repeats, so it sets the target count.
2. All coefficients are real. Apply the complex conjugate pairs rule to add 1 − 2i. These two zeros leave one place; that zero must be real because a nonreal zero would need another partner.
3. Use the Rational Zero Theorem to list ±1, ±5, ±[[1|2]], ±[[5|2]]. The numerators divide 5 and the denominators divide 2. Test small candidates: f(1) = 12, f(−1) = −8, and f([[1|2]]) = [[17|2]]; none gives zero.
4. Test −[[1|2]] by synthetic division with 2, −3, 8, 5. Bring down 2, then multiply and add: −3 − 1 = −4, 8 + 2 = 10, and 5 − 5 = 0. The Remainder Theorem identifies the final 0 as f(−[[1|2]]). The other bottom entries give the quotient 2x² − 4x + 10, and the Factor Theorem gives f(x) = (x + [[1|2]])(2x² − 4x + 10).
5. Collect −[[1|2]], 1 + 2i and 1 − 2i. The Fundamental Theorem’s count is met and the nonreal pair is complete, so the search is finished.

## Watch Out

Wrong: count only distinct intercepts. Right: count real and nonreal zeros with multiplicity to the degree.

## Diagrams

![The graph of y = (x − 2)² + 1 for x from −1 to 5, with the vertex marked.](./assets/diagrams/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs-picture-1.svg)

## Connections

- **Interactive lesson:** [The Fundamental Theorem of Algebra and complex conjugate pairs on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md)
- **Previous in unit:** [Finding every zero, step by step](./finding-every-zero-step-by-step.md)
- **Next in unit:** [Building a polynomial from its zeros](./building-a-polynomial-from-its-zeros.md)
- **Builds on:** [Finding every zero, step by step](../../college-algebra/zeros-of-polynomial-functions/finding-every-zero-step-by-step.md) — Dividing out each zero found to lower the degree, as in the step-by-step zero search
- **Builds on:** [The number i and the square root of a negative number](../../college-algebra/complex-numbers/the-number-i-and-the-square-root-of-a-negative-number.md) — Writing nonreal zeros with i
- **Builds on:** [The conjugate and dividing complex numbers](../../college-algebra/complex-numbers/the-conjugate-and-dividing-complex-numbers.md) — Pairing each nonreal zero with its conjugate
- **Builds on:** [Multiplicity and what the graph does at a zero](../../college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md) — Counting zeros with multiplicity
- **Comes back in:** [Building a polynomial from its zeros](../../college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros.md) — Adding the conjugate partner of a nonreal zero
- **Comes back in:** [Descartes' Rule of Signs](../../college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs.md) — Using the degree count and the even number of nonreal zeros
