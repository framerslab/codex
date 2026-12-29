---
id: 98da0242-cdfa-52ee-a55f-a5a34e86d362
slug: what-a-logarithm-asks
title: What a logarithm asks
summary: Some questions run an exponent backward.
extractiveSummary: Some questions run an exponent backward.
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
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  - college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator
  - college-algebra/properties-of-logarithms/the-product-rule
  - college-algebra/properties-of-logarithms/the-quotient-rule
  - college-algebra/properties-of-logarithms/the-power-rule
  - college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation
  - college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities
  - statistics/regression-and-anova/residuals-r-squared-and-regression-inference
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# What a logarithm asks

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Logarithmic functions on [Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/what-a-logarithm-asks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/what-a-logarithm-asks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Some questions run an exponent backward. 2 to what power is 8? The answer, 3, is the **logarithm** of 8 to base 2, written log_{2} 8 = 3. A logarithm is an exponent: log_{b} x is the power you raise b to in order to get x. It works like a chain message in which each person sends it to two new people: starting from one sender, round 1 reaches 2 people, round 2 reaches 4 and round 3 reaches 8, so the round that reaches 8 people is round log_{2} 8 = 3. The base b is a positive number other than 1, and x must be positive, because a positive base raised to any power gives a positive result.

## Core Rule

For b > 0, b ≠ 1 and x > 0: log_{b} x = y means exactly b^{y} = x.

## Key Steps

1. Name the base, the exponent and the result.
2. To write logarithmic form, put the exponent alone: log_{base} (result) = exponent.
3. To write exponential form, raise the base to the logarithm's value: base^{value} = the input.
4. Check that the base is positive and not 1, and that the input of the logarithm is positive.

## Watch Out

Swapping the parts. log_{2} 8 = 3 is 2³ = 8, not 3² = 8 or 8³ = 2. The base of the logarithm is the base of the power, and the logarithm's value is the exponent.

## Diagrams

![A table of the inputs y and the outputs 2^y: −2 gives 1/4, −1 gives 1/2, 0 gives 1, 1 gives 2, 2 gives 4 and 3 gives 8.](./assets/diagrams/what-a-logarithm-asks-picture-1.svg)

## Connections

- **Interactive lesson:** [What a logarithm asks on Quarry School](https://quarry.school/courses/college-algebra/logarithmic-functions/what-a-logarithm-asks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/logarithmic-functions/what-a-logarithm-asks.md)
- **Next in unit:** [Values you can find without a calculator](./values-you-can-find-without-a-calculator.md)
- **Builds on:** [The exponential function f(x) = a · b^{x}](../../college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x.md) — Using the exponential function b^{x} with a positive base other than 1
- **Builds on:** [Undoing a function, and what f^-1 means](../../college-algebra/inverse-functions/undoing-a-function-and-what-f-1-means.md) — Running a function backward from an output to its input
- **Comes back in:** [Values you can find without a calculator](../../college-algebra/logarithmic-functions/values-you-can-find-without-a-calculator.md) — Reading a logarithm as the exponent from its definition
- **Comes back in:** [The product rule](../../college-algebra/properties-of-logarithms/the-product-rule.md) — Reading a logarithm as an exponent
- **Comes back in:** [The quotient rule](../../college-algebra/properties-of-logarithms/the-quotient-rule.md) — Reading a logarithm as an exponent
- **Comes back in:** [The power rule](../../college-algebra/properties-of-logarithms/the-power-rule.md) — Reading a logarithm as an exponent
- **Comes back in:** [Solve a logarithmic equation](../../college-algebra/exponential-and-logarithmic-equations/solve-a-logarithmic-equation.md) — Rewriting a logarithm in exponential form
- **Comes back in:** [Logarithmic inequalities](../../college-algebra/exponential-and-logarithmic-inequalities/logarithmic-inequalities.md) — Reading the logarithm as the inverse of the exponential
- **Comes back in:** [Residuals, R² and regression inference](../../statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md) — Taking base-10 logarithms to linearize exponential growth and exponentiating to back-transform predictions.
