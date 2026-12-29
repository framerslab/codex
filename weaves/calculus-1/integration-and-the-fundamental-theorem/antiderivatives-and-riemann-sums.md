---
id: e5f99a35-2056-5baa-94ed-eec07a0dbf62
slug: antiderivatives-and-riemann-sums
title: Antiderivatives and Riemann sums
summary: 'Suppose a dam gauge records river inflow every hour, and you want the total volume added over
  a shift: multiplying each reading by one hour and adding the strips estimates the total.'
extractiveSummary: 'Suppose a dam gauge records river inflow every hour, and you want the total volume
  added over a shift: multiplying each reading by one hour and adding the strips estimates the total.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - integration-and-the-fundamental-theorem
tags:
- calculus-1
- distilled-summary
- integration-and-the-fundamental-theorem
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules
  - calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Antiderivatives and Riemann sums

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Integration and the Fundamental Theorem on [Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Suppose a dam gauge records river inflow every hour, and you want the total volume added over a shift: multiplying each reading by one hour and adding the strips estimates the total. In the same way, **Riemann sums** approximate signed area under a curve using narrow rectangles (while the Trapezoidal Rule refines that estimate with trapezoids). Reversing differentiation gives an **antiderivative** (or **indefinite integral**): a whole family of functions F(x) + C whose derivative recovers f(x).

## Core Rule

Indefinite power rule: ∫ x^{n} dx = [[x^{n + 1}|n + 1]] + C for n ≠ −1 on intervals where the powers are defined, and ∫ [[1|x]] dx = ln|x| + C on any interval avoiding 0 (with independent constants on x > 0 and x < 0 if both sides of the disconnected domain are used). Definite integral (for integrable f, such as continuous f on [a, b]): ∫_{a}^{b} f(x) dx = lim_{n → ∞} Σ_{k = 1}^{n} f(x_{k}^{*}) Δx with Δx = [[b − a|n]]. Trapezoidal Rule: T_{n} = [[Δx|2]](f(x₀) + 2f(x₁) + ... + 2f(x_{n − 1}) + f(x_{n})).

## Key Steps

1. For an indefinite integral, rewrite roots and fractions as powers, apply antiderivative rules term by term, and append + C.
2. Differentiate your antiderivative mentally to verify it matches the integrand exactly.
3. For a Riemann sum on [a, b] with n equal strips, find Δx = [[b − a|n]] and list x_{k} = a + kΔx.
4. Evaluate f at the chosen sample points, add the heights, and multiply by Δx; for T_{n}, double interior heights and multiply by [[Δx|2]].

## Watch Out

Applying the reverse power rule to ∫ [[1|x]] dx and dividing by zero ([[x^{0}|0]]) instead of using ∫ [[1|x]] dx = ln|x| + C.

## Diagrams

![A table of the inputs x and the outputs 3x − 2: 1 gives 1, 3 gives 7, 5 gives 13 and 7 gives 19.](./assets/diagrams/antiderivatives-and-riemann-sums-picture-1.svg)

## Connections

- **Interactive lesson:** [Antiderivatives and Riemann sums on Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums.md)
- **Next in unit:** [Fundamental Theorem of Calculus](./the-fundamental-theorem-of-calculus.md)
- **Builds on:** [Power, product, and quotient rules](../../calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md) — Reversing the power rule and basic derivative rules to build antiderivatives.
- **Builds on:** [Infinite limits and asymptotes](../../calculus-1/limits-and-continuity/infinite-limits-and-limits-at-infinity.md) — Taking the limit as the number of strips n → ∞ to define exact definite integrals.
- **Comes back in:** [Fundamental Theorem of Calculus](../../calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus.md) — Evaluating definite integral Riemann-sum limits directly via antiderivative subtraction.
