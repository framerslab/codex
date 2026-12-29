---
id: b2a1c061-eaba-5d78-8926-297ae678a440
slug: power-product-and-quotient-rules
title: Power, product, and quotient rules
summary: Computing limits from scratch for every formula is slow, so we distill the limit definition into
  reusable differentiation rules.
extractiveSummary: Computing limits from scratch for every formula is slow, so we distill the limit definition
  into reusable differentiation rules.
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
  - calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions
  - calculus-1/applications-of-derivatives/related-rates-and-motion
  - calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity
  - calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums
  - deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Power, product, and quotient rules

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Derivatives and differentiation rules on [Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Computing limits from scratch for every formula is slow, so we distill the limit definition into reusable differentiation rules. The **Power Rule** differentiates powers of x in one step by bringing the exponent down in front and lowering the exponent by 1. For products and ratios, derivatives do not pass straight across multiplication or division. Picture expanding both sides of a tiled floor: enlarging the length and width adds a strip along the right edge and a strip along the top edge, which is why the **Product Rule** combines two cross-terms instead of multiplying the two individual derivatives. Ratios of changing quantities follow the **Quotient Rule**, balancing how changes in the numerator and denominator pull the fraction in opposite directions. Differentiating a derivative again yields **higher-order derivatives** such as f''(x).

## Core Rule

Constant: (c)' = 0 everywhere (including c = 1 at x = 0). Power Rule: (x^{n})' = n x^{n − 1} for every real n on x > 0; when n ≠ 0, the same formula holds for all real x if n is a positive integer, for all x ≠ 0 if n is a negative integer, and wherever else x^{n} is defined and differentiable (for n = 0, (1)' = 0 by the Constant Rule). Sum/multiple: for constants a, b and differentiable f, g, (af + bg)' = af' + bg'. Product Rule: (fg)' = f'g + fg' for differentiable f and g. Quotient Rule: ([[f|g]])' = [[f'g − fg'|g²]] wherever f and g are differentiable and g(x) ≠ 0.

## Key Steps

1. Rewrite roots and single-term denominators as rational or negative powers before differentiating.
2. For a product f(x)g(x), list f, f', g, and g' separately, then assemble f'g + fg'.
3. For a quotient [[f(x)|g(x)]], list f, f', g, and g', then assemble [[f'g − fg'|g²]] without expanding g² unless it simplifies.
4. For higher-order derivatives f''(x), f'''(x), simplify each derivative before differentiating again.

## Watch Out

Writing (x² · x³)' = (2x)(3x²) = 6x³ instead of using the Product Rule (or adding exponents first to get (x⁵)' = 5x⁴). Multiplying derivatives directly almost always gives the wrong answer.

## Diagrams

![For positive, increasing factors f(x) > 0 and g(x) > 0 that are differentiable at x, growing a rectangle by Δf and Δg adds strips g·Δf and f·Δg plus the corner Δf·Δg; after dividing by Δx, the corner term (Δf/Δx) · Δg tends to f'(x) · 0 = 0 as Δx → 0 (because differentiability makes Δf/Δx → f'(x) finite and continuity forces Δg → 0), while the two strip rates tend to gf' + fg'.](./assets/diagrams/power-product-and-quotient-rules-picture-1.svg)

## Connections

- **Interactive lesson:** [Power, product, and quotient rules on Quarry School](https://quarry.school/courses/calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/derivatives-and-differentiation-rules/power-product-and-quotient-rules.md)
- **Previous in unit:** [Limit definition of the derivative](./limit-definition-of-the-derivative.md)
- **Next in unit:** [Trig, exponential, and log derivatives](./derivatives-of-trig-exponential-and-log-functions.md)
- **Builds on:** [Limit definition of the derivative](../../calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative.md) — Distilling the limit definition into reusable symbolic shortcuts.
- **Comes back in:** [Trig, exponential, and log derivatives](../../calculus-1/derivatives-and-differentiation-rules/derivatives-of-trig-exponential-and-log-functions.md) — Combining trig, exponential, and logarithmic derivatives with product and quotient rules.
- **Comes back in:** [Related rates and motion](../../calculus-1/applications-of-derivatives/related-rates-and-motion.md) — Taking first and second derivatives of position s(t) to obtain velocity and acceleration.
- **Comes back in:** [Extrema, MVT, and concavity](../../calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity.md) — Computing first and second derivatives to locate critical numbers and inflection points.
- **Comes back in:** [Antiderivatives and Riemann sums](../../calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums.md) — Reversing the power rule and basic derivative rules to build antiderivatives.
- **Comes back in:** [SGD, momentum, and adaptive optimizers](../../deep-learning/optimization-regularization-and-normalization/sgd-momentum-and-adaptive-optimizers.md) — Applying the power and constant-multiple differentiation rules to differentiate the quadratic objective 0.5 * (w[0]^2 + 40 * w[1]^2) into its exact gradient (w[0], 40 * w[1]).
