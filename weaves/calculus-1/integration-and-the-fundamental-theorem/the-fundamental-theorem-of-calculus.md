---
id: a4ed26ba-ade3-5cea-a350-0f8147db1f42
slug: the-fundamental-theorem-of-calculus
title: Fundamental Theorem of Calculus
summary: 'Think of water pouring from a faucet into a bucket: the rate at which the running total climbs
  equals the faucet''s flow rate at that instant.'
extractiveSummary: 'Think of water pouring from a faucet into a bucket: the rate at which the running
  total climbs equals the faucet''s flow rate at that instant.'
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
  - calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums
  - calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso:
  - calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution
  - calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Fundamental Theorem of Calculus

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Integration and the Fundamental Theorem on [Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of water pouring from a faucet into a bucket: the rate at which the running total climbs equals the faucet's flow rate at that instant. The **Fundamental Theorem of Calculus** makes this two-way link between derivatives and definite integrals exact. Part 1 says that differentiating an area-so-far function recovers the height of the curve itself. Part 2 says that you can evaluate a definite integral by finding any antiderivative F and computing F(b) − F(a), avoiding Riemann sums altogether.

## Core Rule

FTC Part 1: when f is continuous on an interval containing a and all nearby values of g(u) for u near x (with g(x) interior to that interval) and g is differentiable at x, [[d|dx]] ∫_{a}^{g(x)} f(t) dt = f(g(x)) g'(x). FTC Part 2: ∫_{a}^{b} f(x) dx = F(b) − F(a) when f is continuous on [a, b] and F' = f. Net Change: ∫_{a}^{b} F'(t) dt = F(b) − F(a) when F' is integrable on [a, b] (for instance continuous). Average value: f_{avg} = [[1|b − a]] ∫_{a}^{b} f(x) dx for integrable f and b > a.

## Key Steps

1. To differentiate an integral with one variable bound and one constant bound, place the variable bound on top (swapping bounds with a minus sign if it starts on the bottom), substitute it into f, and multiply by its derivative; when both bounds vary from h(x) to g(x), split at a constant c in the interval of continuity and differentiate each piece to get f(g(x)) g'(x) − f(h(x)) h'(x), under the stated continuity and differentiability conditions.
2. To evaluate ∫_{a}^{b} f(x) dx, verify f is continuous on [a, b], find one antiderivative F(x), and compute F(b) − F(a).
3. For total distance, integrate |v(t)| directly using total distance = ∫_{a}^{b} |v(t)| dt. When [a, b] divides into finitely many constant-sign pieces, split at every boundary where v(t) changes sign, including both zeros where v(t) = 0 and jumps where v(t) switches sign, integrate v(t) on each piece, take absolute values, and add.
4. For average value on [a, b], compute ∫_{a}^{b} f(x) dx and divide by (b − a).

## Watch Out

Applying FTC Part 2 across an infinite discontinuity inside [a, b], such as writing ∫_{−1}^{1} [[1|x²]] dx = [ −[[1|x]] ]_{−1}^{1} = −2 even though [[1|x²]] is always positive and undefined at x = 0.

## Diagrams

![The graph of y = x² for x from 0 to 3.4.](./assets/diagrams/the-fundamental-theorem-of-calculus-picture-1.svg)

## Connections

- **Interactive lesson:** [Fundamental Theorem of Calculus on Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus.md)
- **Previous in unit:** [Antiderivatives and Riemann sums](./antiderivatives-and-riemann-sums.md)
- **Next in unit:** [Integration by u-substitution](./integration-by-u-substitution.md)
- **Builds on:** [Antiderivatives and Riemann sums](../../calculus-1/integration-and-the-fundamental-theorem/antiderivatives-and-riemann-sums.md) — Evaluating definite integral Riemann-sum limits directly via antiderivative subtraction.
- **Builds on:** [Chain Rule and implicit derivatives](../../calculus-1/derivatives-and-differentiation-rules/the-chain-rule-and-implicit-differentiation.md) — Multiplying by g'(x) when applying FTC Part 1 to a composite upper bound g(x).
- **Comes back in:** [Integration by u-substitution](../../calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution.md) — Evaluating definite u-substitutions directly at transformed bounds g(a) and g(b).
- **Comes back in:** [Areas and volumes by slicing](../../calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing.md) — Evaluating area and cross-sectional volume slice integrals via FTC Part 2.
