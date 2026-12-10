---
id: 82b9f8c7-adcf-56e1-8ae4-a95d7f6e6a3c
slug: values-you-can-find-without-a-calculator
title: Values you can find without a calculator
summary: Two values hold for every base.
extractiveSummary: Two values hold for every base.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - logarithmic-functions
tags:
- college-algebra
- distilled-summary
- logarithmic-functions
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/logarithmic-functions/common-and-natural-logarithms
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  - college-algebra/properties-of-logarithms/the-product-rule
  - college-algebra/properties-of-logarithms/the-quotient-rule
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# Values you can find without a calculator

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Logarithmic functions on [Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Two values hold for every base. log_{b} 1 = 0, because b⁰ = 1. log_{b} b = 1, because b¹ = b. And a logarithm undoes its own base's power: log_{b} (b^{x}) = x, because the exponent that turns b into b^{x} is x. Going the other way, b^{log_{b} x} = x for x > 0: raise b to the power that makes x, and you get x. These two facts say the logarithm and the exponential function with the same base undo each other, the way tying a knot and untying it do.

## Core Rule

For b > 0 and b ≠ 1: log_{b} 1 = 0, log_{b} b = 1, log_{b} (b^{x}) = x for every real x, and b^{log_{b} x} = x for every x > 0.

## Key Steps

1. Write the input as a power of the base where you can: 81 = 3⁴, [[1|25]] = 5^{−2}, √{2} = 2^{[[1|2]]}.
2. Read the exponent: log_{b} (b^{x}) = x.
3. When the input is not an integer power of the base (as 81 = 3⁴ and [[1|8]] = 2^{−3} are), find the two consecutive integer powers it lies between: for b > 1, if b^{n} < x < b^{n + 1}, then n < log_{b} x < n + 1 (n is negative for an input between 0 and 1); for 0 < b < 1 the powers shrink as n grows, so b^{n + 1} < x < b^{n} gives n < log_{b} x < n + 1.

## Watch Out

Reading log_{b} 1 as 1. The logarithm of 1 is 0 in every base, because b⁰ = 1. It is log_{b} b that equals 1.

## Connections

- **Interactive lesson:** [Values you can find without a calculator on Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md)
- **Previous in unit:** [What a logarithm asks](./what-a-logarithm-asks.md)
- **Next in unit:** [Common and natural logarithms](./common-and-natural-logarithms.md)
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Reading a logarithm as the exponent from its definition
- **Builds on:** [A function and its inverse undo each other](../../college-algebra/inverses-and-radical-functions/a-function-and-its-inverse-undo-each-other.md) — Using that a function and its inverse undo each other
- **Comes back in:** [Common and natural logarithms](../../college-algebra/logarithmic-functions/common-and-natural-logarithms.md) — Applying the exact-value facts with base 10 or e
- **Comes back in:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Using log_{b} (b^{y}) = y to show every real number is a logarithm
- **Comes back in:** [The product rule](../../college-algebra/properties-of-logarithms/the-product-rule.md) — Evaluating a logarithm of a power of its base
- **Comes back in:** [The quotient rule](../../college-algebra/properties-of-logarithms/the-quotient-rule.md) — Evaluating a logarithm of a power of its base
