---
id: b94080a4-a154-5ace-89e1-2631deb704e3
slug: descartes-rule-of-signs
title: Descartes' Rule of Signs
summary: '**The big picture:** Use coefficient signs to limit the possible positive and negative zero
  counts.'
extractiveSummary: '**The big picture:** Use coefficient signs to limit the possible positive and negative
  zero counts.'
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
  - college-algebra/zeros-of-polynomial-functions/building-a-polynomial-from-its-zeros
  - college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs
  - college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Descartes' Rule of Signs

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Zeros of polynomial functions on [Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**The big picture:** Use coefficient signs to limit the possible positive and negative zero counts. The counts include repeats and can differ from the number of sign changes. Earlier lessons found zeros and built polynomials; use this rule to guide and check those searches.

## Core Rule

**Descartes' Rule of Signs.** Let f(x) be a polynomial with real coefficients, written from the highest power down, with missing terms skipped. (1) The number of positive real zeros equals the number of sign changes in f(x), or is less than that by an even number. (2) The number of negative real zeros equals the number of sign changes in f(−x), or is less than that by an even number. Zeros are counted with multiplicity, and a zero at x = 0 belongs to neither group.

## Key Steps

1. For f(x) = x³ − 4x² + x + 6, keep the terms in descending powers, as Descartes’ Rule of Signs requires. The constant 6 is nonzero, so 0 is not a zero to count separately.
2. Read the signs +, −, +, +. There are 2 changes between neighbors. Descartes’ rule gives 2 or 0 positive real zeros, counting repeats, because the count can drop by an even number.
3. Substitute −x for x to study negative zeros. The rule for powers of a negative flips only odd-power terms: f(−x) = −x³ − 4x² − x + 6. The even-power term and constant keep their signs.
4. Read −, −, −, +: one change. Apply Descartes’ rule to f(−x), giving exactly 1 negative real zero. Subtracting 2 would give a negative count, which is impossible.
5. Use the Fundamental Theorem’s degree count of 3. The possibilities are 2 positive, 1 negative, 0 nonreal; or 0 positive, 1 negative, 2 nonreal. The complex conjugate pairs rule requires an even nonreal count.

## Watch Out

Wrong: call the sign-change count exact. Right: list that count, then 2 less, then 4 less, stopping at 0 or 1.

## Diagrams

![A number line with the intervals (−∞, 0) and (0, ∞) marked, and a tick at −1, 2 and 3.](./assets/diagrams/descartes-rule-of-signs-picture-1.svg)

## Connections

- **Interactive lesson:** [Descartes' Rule of Signs on Quarry School](https://quarry.school/courses/college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/zeros-of-polynomial-functions/descartes-rule-of-signs.md)
- **Previous in unit:** [Building a polynomial from its zeros](./building-a-polynomial-from-its-zeros.md)
- **Builds on:** [The Fundamental Theorem of Algebra and complex conjugate pairs](../../college-algebra/zeros-of-polynomial-functions/the-fundamental-theorem-of-algebra-and-complex-conjugate-pairs.md) — Using the degree count and the even number of nonreal zeros
- **Builds on:** [Multiplicity and what the graph does at a zero](../../college-algebra/graphs-of-polynomial-functions/multiplicity-and-what-the-graph-does-at-a-zero.md) — Counting repeated zeros with their multiplicity
