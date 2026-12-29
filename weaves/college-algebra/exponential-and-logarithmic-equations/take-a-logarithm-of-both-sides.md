---
id: 828c1d71-dc51-57cc-856b-b5b40cc30486
slug: take-a-logarithm-of-both-sides
title: Take a logarithm of both sides
summary: When the other side is not a power of the base you can recognize, as in 2^{x} = 40, where 40
  is not a whole-number power of 2, take a logarithm of both sides.
extractiveSummary: When the other side is not a power of the base you can recognize, as in 2^{x} = 40,
  where 40 is not a whole-number power of 2, take a logarithm of both sides.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-and-logarithmic-equations
tags:
- college-algebra
- distilled-summary
- exponential-and-logarithmic-equations
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/exponential-and-logarithmic-equations/rewrite-both-sides-with-one-base
  - college-algebra/properties-of-logarithms/the-power-rule
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation
  - college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations
  - college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time
  - college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling
  - college-algebra/exponential-and-logarithmic-models/logistic-growth
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# Take a logarithm of both sides

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Exponential and logarithmic equations on [Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When the other side is not a power of the base you can recognize, as in 2^{x} = 40, where 40 is not a whole-number power of 2, take a logarithm of both sides. The rule log(b^{x}) = x · log b brings the exponent down, so x · log 2 = log 40 and x = [[log 40|log 2]] ≈ 5.32. Any allowed base (positive and not 1) works if you use it on both sides; the common logarithm and the natural logarithm are on the calculator. It is like using a measuring tape to read off a height you could not guess: the logarithm reads the exponent off the number.

## Core Rule

For b > 0, b ≠ 1 and c > 0: b^{x} = c exactly when x = [[log c|log b]] = [[ln c|ln b]]. An equation b^{x} = c with c ≤ 0 has no real solution.

## Key Steps

1. Isolate the power: get b^{(...)} alone on one side.
2. Check that the other side, a number, is positive; if it is 0 or negative, there is no real solution.
3. Take log or ln of both sides and bring the exponent down: log(b^{u}) = u · log b.
4. Solve for x, then round only at the end and check in the original equation.

## Watch Out

Treating 3 · 2^{x} as 6^{x}. In 3 · 2^{x} = 60, ln(3 · 2^{x}) is not x · ln 6; dividing by 3 first leaves a single power, which a logarithm brings down cleanly.

## Diagrams

![A table of the inputs x and the outputs 2^x: 4 gives 16, 5 gives 32, 6 gives 64 and 7 gives 128.](./assets/diagrams/take-a-logarithm-of-both-sides-picture-1.svg)

## Connections

- **Interactive lesson:** [Take a logarithm of both sides on Quarry School](https://quarry.school/courses/college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-and-logarithmic-equations/take-a-logarithm-of-both-sides.md)
- **Previous in unit:** [Rewrite both sides with one base](./rewrite-both-sides-with-one-base.md)
- **Next in unit:** [Solve a logarithmic equation](./solve-a-logarithmic-equation.md)
- **Builds on:** [The power rule](../../college-algebra/properties-of-logarithms/the-power-rule.md) — Bringing the exponent down with the power rule
- **Comes back in:** [Doubling time and growth equations](../../college-algebra/exponential-and-logarithmic-equations/doubling-time-and-growth-equations.md) — Taking a logarithm to bring down an unknown exponent
- **Comes back in:** [Half-life and doubling time](../../college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time.md) — Solving for an unknown exponent with a logarithm
- **Comes back in:** [Newton's Law of Cooling](../../college-algebra/exponential-and-logarithmic-models/newton-s-law-of-cooling.md) — Isolating the power and taking ln to find k or a time
- **Comes back in:** [Logistic growth](../../college-algebra/exponential-and-logarithmic-models/logistic-growth.md) — Solving for the time with a logarithm
