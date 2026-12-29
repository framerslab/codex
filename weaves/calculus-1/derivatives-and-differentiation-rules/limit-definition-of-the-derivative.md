---
id: c1e0ba60-925a-5f47-b2f1-8a2870f2cef3
slug: limit-definition-of-the-derivative
title: Limit definition of the derivative
summary: 'Picture a smooth road climbing a hill: the slope between two mile markers is an average grade,
  while the grade directly beneath your tires at one spot is the **derivative**.'
extractiveSummary: 'Picture a smooth road climbing a hill: the slope between two mile markers is an average
  grade, while the grade directly beneath your tires at one spot is the **derivative**.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - derivatives-and-differentiation-rules
tags:
- calculus-1
- derivatives-and-differentiation-rules
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules
  - calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Limit definition of the derivative

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Derivatives and differentiation rules on [Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a smooth road climbing a hill: the slope between two mile markers is an average grade, while the grade directly beneath your tires at one spot is the **derivative**. Mathematically, the derivative of f at x is that instantaneous rate of change, found by shrinking the step h in the difference quotient [[f(x + h) − f(x)|h]] toward zero. Geometrically, a secant line joins two points on a curve; as the second point slides into the first, the secant lines pivot into the **tangent line** whenever their slopes approach a single finite limit, giving the curve's local slope at that point. Sharp corners and vertical tangents have no finite limiting slope, and where a tangent line does exist, it can cross the curve at the point of tangency (as y = 0 does for y = x³) or intersect the curve again elsewhere.

## Core Rule

f'(x) = lim_{h → 0} [[f(x + h) − f(x)|h]] (equivalently f'(a) = lim_{x → a} [[f(x) − f(a)|x − a]]). In Leibniz notation, [[dy|dx]] (read 'the derivative of y with respect to x') names the same derivative f'(x), and [[d|dx]][f(x)] means 'differentiate f(x) with respect to x'. Tangent line at (a, f(a)) when f'(a) exists: y − f(a) = f'(a)(x − a). Differentiable at a ⇒ continuous at a.

## Key Steps

1. Write f(x + h) carefully by replacing every x with (x + h) in parentheses and form the difference quotient [[f(x + h) − f(x)|h]] for h ≠ 0.
2. In algebraic cases where the numerator simplifies so every surviving term carries a factor of h (such as polynomials, rational functions after combining fractions, or radicals after multiplying by a conjugate), expand or rewrite f(x + h) − f(x) to expose that factor.
3. Factor out and cancel h with the denominator (valid because h ≠ 0 inside the limit) when that simplification applies.
4. Take lim_{h → 0} to obtain f'(x), substituting h = 0 when the reduced expression is continuous at h = 0; for other limits or to decide whether a finite derivative exists, follow the strategy below (for instance using one-sided limits or special trig limits). When f'(a) exists, use y − f(a) = f'(a)(x − a) for the tangent line.

## Watch Out

Writing f(x + h) as f(x) + h instead of substituting (x + h) for x, or using f'(x) itself as the slope in y − f(a) = m(x − a) instead of the number f'(a).

## Diagrams

![The graph of y = x² for x from −1 to 4, solid, beside y = 2x − 1, dashed.](./assets/diagrams/limit-definition-of-the-derivative-picture-1.svg)

## Connections

- **Interactive lesson:** [Limit definition of the derivative on Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative.md)
- **Next in unit:** [Power, product, and quotient rules](./power-product-and-quotient-rules.md)
- **Builds on:** [Limit laws and the Squeeze Theorem](../../calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md) — Canceling the zero factor h in the 0/0 difference quotient limit.
- **Comes back in:** [Power, product, and quotient rules](../../calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md) — Distilling the limit definition into reusable symbolic shortcuts.
- **Comes back in:** [Linearization, Newton, and L'Hopital](../../calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital.md) — Using local tangent lines to estimate nearby curve heights and find zeros.
