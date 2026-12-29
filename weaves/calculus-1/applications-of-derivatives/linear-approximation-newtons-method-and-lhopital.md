---
id: e36aa0ab-9900-521a-8be9-b859d261085b
slug: linear-approximation-newtons-method-and-lhopital
title: Linearization, Newton, and L'Hopital
summary: On a gently curving path, walking straight along your current heading for a few steps keeps you
  close to the actual trail.
extractiveSummary: On a gently curving path, walking straight along your current heading for a few steps
  keeps you close to the actual trail.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - applications-of-derivatives
tags:
- applications-of-derivatives
- calculus-1
- distilled-summary
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/applications-of-derivatives/related-rates-and-motion
  - calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative
  - calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/applications-of-derivatives/extrema-mean-value-theorem-and-concavity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Linearization, Newton, and L'Hopital

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Applications of derivatives on [Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

On a gently curving path, walking straight along your current heading for a few steps keeps you close to the actual trail. In the same way, close to any point x = a where a curve is differentiable, the graph hugs its tangent line, and that local straightness powers three calculus tools.

## Core Rule

Linearization: L(x) = f(a) + f'(a)(x − a); differential: dy = f'(x) dx. Newton's method: x_{n + 1} = x_{n} − [[f(x_{n})|f'(x_{n})]] (when f'(x_{n}) ≠ 0). L'Hopital's Rule: suppose f and g are differentiable on a punctured interval around a (or the relevant one-sided or infinite interval) with g'(x) ≠ 0 there, lim_{x → a} f(x) and lim_{x → a} g(x) give the indeterminate form [[0|0]] or [[∞|∞]] (either sign on ∞), and lim_{x → a} [[f'(x)|g'(x)]] exists as a finite number or ±∞; then lim_{x → a} [[f(x)|g(x)]] = lim_{x → a} [[f'(x)|g'(x)]].

## Key Steps

1. For linear approximation, choose a convenient nearby anchor a where f(a) and f'(a) are exact, build L(x) = f(a) + f'(a)(x − a), and evaluate at the target x.
2. For estimating measurement error with differentials, use the measured input value a as the anchor, take the possible input measurement deviation as dx, compute dy = f'(a) dx, and estimate the maximum output error magnitude as |f'(a)| · |dx|_{max}.
3. For Newton's method updates: choose an initial guess x_{0} near the root. Before each step, check whether f(x_{n}) = 0 (if so, stop at that exact root); otherwise verify that f'(x_{n}) exists and is nonzero, and compute x_{n + 1} = x_{n} − [[f(x_{n})|f'(x_{n})]] until both step size |x_{n + 1} − x_{n}| and residual |f(x_{n + 1})| fall within your stopping tolerance.
4. Verify or recover from Newton's method: because small step size and residual do not by themselves bound distance to a root, check continuous f for a sign change on a small bracket [x_{n + 1} − δ, x_{n + 1} + δ] to confirm by IVT that a root lies within distance δ. A sign change cannot bracket an isolated even-multiplicity root by itself (such as f(x) = (x − 1)², where f stays nonnegative around x = 1); in that case inspect f directly (for instance factoring, solving f'(x) = 0 to locate candidate tangent roots and substituting each candidate into f to verify f(x) = 0, or checking an algebraic lower bound). If f(x_{n}) ≠ 0 and f'(x_{n}) is zero or does not exist (such as at a corner), or if iterates cycle or diverge, restart from a new initial guess or switch to bisection on a sign-changing bracket.
5. Bisection fallback procedure: pick an interval [a, b] where continuous f has opposite endpoint signs (f(a) and f(b) have opposite signs). Evaluate f at midpoint m = [[a + b|2]]; stop if f(m) = 0, otherwise compare the signs of f(a) and f(b) with f(m) and replace the endpoint whose value shares the sign of f(m). Repeat halving until the bracket width is at most 2δ, so its midpoint lies within distance δ of a root in [a, b] (if [a, b] has multiple roots, bisection need not converge to the same root Newton started toward).

## Watch Out

Applying L'Hopital's Rule to a quotient that is not in [[0|0]] or [[∞|∞]] form, whether on the first step or after a prior step resolves the indeterminacy. For example, in lim_{x → 1} [[x² − 1|x² − x]], the first L'Hopital step gives lim_{x → 1} [[2x|2x − 1]] = [[2|1]] = 2 directly; differentiating top and bottom a second time violates the indeterminate-form hypothesis and produces [[2|2]] = 1 instead of 2.

## Diagrams

![The graph of y = √x for x from 0 to 9, solid, beside y = 0.25x + 1, dashed.](./assets/diagrams/linear-approximation-newtons-method-and-lhopital-picture-1.svg)

![The graph of y = √x for x from 0 to 9, solid, beside y = 0.25x + 1, dashed.](./assets/diagrams/linear-approximation-newtons-method-and-lhopital-picture-2.svg)

## Connections

- **Interactive lesson:** [Linearization, Newton, and L'Hopital on Quarry School](https://quarry.school/courses/calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/applications-of-derivatives/linear-approximation-newtons-method-and-lhopital.md)
- **Previous in unit:** [Related rates and motion](./related-rates-and-motion.md)
- **Next in unit:** [Extrema, MVT, and concavity](./extrema-mean-value-theorem-and-concavity.md)
- **Builds on:** [Limit definition of the derivative](../../calculus-1/derivatives-and-differentiation-rules/limit-definition-of-the-derivative.md) — Using local tangent lines to estimate nearby curve heights and find zeros.
- **Builds on:** [Limit laws and the Squeeze Theorem](../../calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md) — Resolving 0/0 and ∞/∞ indeterminate limit forms with L'Hopital's Rule.
