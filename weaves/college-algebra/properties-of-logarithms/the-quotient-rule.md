---
id: 0d0b8c55-4790-53ca-bd11-39467a96406b
slug: the-quotient-rule
title: The quotient rule
summary: 'Dividing powers of one base subtracts their exponents: 2⁷ ÷ 2³ = 2⁴.'
extractiveSummary: 'Dividing powers of one base subtracts their exponents: 2⁷ ÷ 2³ = 2⁴.'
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
  - college-algebra/properties-of-logarithms/the-product-rule
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/properties-of-logarithms/the-power-rule
  - college-algebra/properties-of-logarithms/expanding-and-condensing
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-01'
---

# The quotient rule

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Properties of logarithms on [Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/the-quotient-rule/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/the-quotient-rule.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Dividing powers of one base subtracts their exponents: 2⁷ ÷ 2³ = 2⁴. So the logarithm of a quotient is the logarithm of the top minus the logarithm of the bottom: log_{2} ([[128|8]]) = log_{2} 128 − log_{2} 8 = 7 − 3 = 4. It is like counting floors in a building: going from floor 3 to floor 7 is 7 − 3 = 4 floors up. Both the top and the bottom must be positive.

## Core Rule

For b > 0, b ≠ 1, M > 0 and N > 0: log_{b} ([[M|N]]) = log_{b} M − log_{b} N.

## Key Steps

1. Check that the base is positive and not 1, and that the top and the bottom are positive.
2. To expand, write the logarithm of the top minus the logarithm of the bottom.
3. To combine a difference of logarithms with one base, write the logarithm of the quotient, the first input over the second.
4. Evaluate any logarithm whose input is a power of the base.

## Watch Out

Dividing the logarithms instead of the inputs. log_{b} M ÷ log_{b} N is not, in general, log_{b} ([[M|N]]): the quotient rule turns a quotient of inputs into a difference of logarithms.

## Connections

- **Interactive lesson:** [The quotient rule on Quarry School](https://quarry.school/courses/college-algebra/properties-of-logarithms/the-quotient-rule/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/properties-of-logarithms/the-quotient-rule.md)
- **Previous in unit:** [The product rule](./the-product-rule.md)
- **Next in unit:** [The power rule](./the-power-rule.md)
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Reading a logarithm as an exponent
- **Builds on:** [Values you can find without a calculator](../../college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md) — Evaluating a logarithm of a power of its base
- **Comes back in:** [Expanding and condensing](../../college-algebra/properties-of-logarithms/expanding-and-condensing.md) — Combining a difference of logarithms as a quotient
