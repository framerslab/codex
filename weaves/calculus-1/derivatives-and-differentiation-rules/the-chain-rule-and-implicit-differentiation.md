---
id: ed112210-3ffb-55d3-9c05-bb06fe716fa4
slug: the-chain-rule-and-implicit-differentiation
title: Chain Rule and implicit derivatives
summary: 'The **Chain Rule** differentiates a function wrapped inside another function: differentiate
  the outer layer while keeping the inside untouched, then multiply by the derivative of the inside, written
  [[dy|dx]] =...'
extractiveSummary: 'The **Chain Rule** differentiates a function wrapped inside another function: differentiate
  the outer layer while keeping the inside untouched, then multiply by the derivative of the inside, written
  [[dy|dx]] =...'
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
  - calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions
  - trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/applications-of-derivatives/related-rates-and-motion
  - calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus
  - calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Chain Rule and implicit derivatives

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Derivatives and differentiation rules on [Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The **Chain Rule** differentiates a function wrapped inside another function: differentiate the outer layer while keeping the inside untouched, then multiply by the derivative of the inside, written [[dy|dx]] = [[dy|du]] · [[du|dx]]. Picture three meshed gears: if the middle gear turns 3 times as fast as the first gear and the final gear turns 4 times as fast as the middle gear, the final gear turns 4 · 3 = 12 times as fast as the first. The same rule powers **implicit differentiation**, logarithmic differentiation, and inverse function derivatives.

## Core Rule

Chain Rule: if g is differentiable at x and f is differentiable at g(x), then f ∘ g is differentiable at x and [[d|dx]][f(g(x))] = f'(g(x)) · g'(x) (or [[dy|dx]] = [[dy|du]] · [[du|dx]] at u = g(x)). Inverse derivative: if f is continuous and one-to-one on an open interval containing a, then f^{−1} is continuous at b = f(a); under this hypothesis (or, under the weaker alternative hypothesis that f is one-to-one with f^{−1} defined on an open interval around b = f(a) and continuous at b), if f'(a) exists and f'(a) ≠ 0, then f^{−1} is differentiable at b and (f^{−1})'(b) = [[1|f'(a)]]. Inverse trig: (arcsin x)' = [[1|√{1 − x²}]] (−1 < x < 1), (arccos x)' = −[[1|√{1 − x²}]] (−1 < x < 1), (arctan x)' = [[1|1 + x²]] (all real x).

## Key Steps

1. Identify the outermost function f(u) and the inner expression u = g(x).
2. Differentiate f with respect to u while copying u unchanged inside, then multiply by g'(x); repeat if g(x) itself is nested.
3. For implicit equations, differentiate both sides with respect to x using the rule matching each term's structure (for example, the Product or Quotient Rule on products or quotients of x and y such as (2xy)' = 2y + 2x [[dy|dx]], and the Chain and Sum Rules on compositions such as (sin(x + y))' = cos(x + y)(1 + [[dy|dx]])), multiplying by [[dy|dx]] whenever differentiating through y; then collect [[dy|dx]] terms on one side and divide where the coefficient is nonzero.
4. For variable-exponent powers y = f(x)^{g(x)} on intervals where f(x) > 0 (so y > 0), take ln of both sides, bring g(x) down as a product, differentiate implicitly, and multiply through by y.

## Watch Out

Differentiating the inside expression inside the outer derivative, such as writing [[d|dx]][sin(x²)] = cos(2x) instead of cos(x²) · 2x. The inner expression stays untouched inside the outer derivative and its derivative multiplies on the outside.

## Diagrams

![Two machines in a row: x goes into u = 3x² + 1, 3x² + 1 comes out and goes into y = u⁵, and (3x² + 1)⁵ comes out.](./assets/diagrams/the-chain-rule-and-implicit-differentiation-picture-1.svg)

## Connections

- **Interactive lesson:** [Chain Rule and implicit derivatives on Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md)
- **Previous in unit:** [Trig, exponential, and log derivatives](./derivatives-of-trig-exponential-and-log-functions.md)
- **Builds on:** [Trig, exponential, and log derivatives](../../calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions.md) — Applying the Chain Rule across composite trig, exponential, logarithmic, and inverse functions.
- **Builds on:** [A function and its inverse undo each other, with conditions](../../trigonometry/inverse-trigonometric-functions/a-function-and-its-inverse-undo-each-other-with-conditions.md) — Using inverse trig identities and implicit differentiation to derive arcsin, arccos, and arctan derivatives.
- **Comes back in:** [Related rates and motion](../../calculus-1/applications-of-derivatives/related-rates-and-motion.md) — Differentiating geometric equations implicitly with respect to time t using the Chain Rule.
- **Comes back in:** [Fundamental Theorem of Calculus](../../calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus.md) — Multiplying by g'(x) when applying FTC Part 1 to a composite upper bound g(x).
- **Comes back in:** [Integration by u-substitution](../../calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution.md) — Reversing the Chain Rule by substituting u = g(x) and du = g'(x) dx.
- **Comes back in:** [Computation graphs and backpropagation](../../deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md) — Applying the Chain Rule (dL/dx = (dL/dy) * (dy/dx)) to propagate upstream derivatives backward through composed operations.
