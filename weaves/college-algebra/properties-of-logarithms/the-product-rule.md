---
id: f2167eea-558b-54a0-8367-d4ea5f52c341
slug: the-product-rule
title: The product rule
summary: 'Multiplying powers of one base adds their exponents: 2³ · 2⁴ = 2⁷.'
extractiveSummary: 'Multiplying powers of one base adds their exponents: 2³ · 2⁴ = 2⁷.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - properties-of-logarithms
tags:
- college-algebra
- distilled-summary
- mathematics
- properties-of-logarithms
- quarry-school
relationships:
  prerequisites: &id001
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/properties-of-logarithms/the-quotient-rule
  - college-algebra/properties-of-logarithms/expanding-and-condensing
  - college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# The product rule

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Properties of logarithms on [Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/the-product-rule/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/the-product-rule.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Multiplying powers of one base adds their exponents: 2³ · 2⁴ = 2⁷. A logarithm is an exponent, so the logarithm of a product is the sum of the logarithms: log_{2} (8 · 16) = log_{2} 8 + log_{2} 16 = 3 + 4 = 7. Think of a pile of rice that doubles on each square of a board: a pile 8 times bigger is 3 doublings up, a pile 16 times bigger is 4 more, and a pile 128 times bigger is the 7 doublings together. The rule needs both factors positive, because a logarithm takes only positive inputs.

## Core Rule

For b > 0, b ≠ 1, M > 0 and N > 0: log_{b} (MN) = log_{b} M + log_{b} N.

## Key Steps

1. Check that the base is positive and not 1, and that each factor is positive.
2. To expand, write the logarithm of each factor and add them.
3. To combine a sum of logarithms with one base, write the logarithm of the product.
4. Evaluate any logarithm whose input is a power of the base.

## Watch Out

Splitting a sum. The product rule turns the logarithm of a product into a sum; it says nothing about the logarithm of a sum. There is no general rule that rewrites log_{b} (M + N) as log_{b} M + log_{b} N: the two agree only for special values, such as M = N = 2.

## Connections

- **Interactive lesson:** [The product rule on Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/the-product-rule/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/the-product-rule.md)
- **Next in unit:** [The quotient rule](./the-quotient-rule.md)
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Reading a logarithm as an exponent
- **Builds on:** [Values you can find without a calculator](../../college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md) — Evaluating a logarithm of a power of its base
- **Comes back in:** [Expanding and condensing](../../college-algebra/properties-of-logarithms/expanding-and-condensing.md) — Applying the product rule only to positive factors
- **Comes back in:** [Choosing a model for data](../../college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data.md) — Seeing a logarithmic model add a fixed amount when x is multiplied by a factor
