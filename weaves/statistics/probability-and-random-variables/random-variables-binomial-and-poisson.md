---
id: 6ff9be5b-ccfc-517d-8e6b-097946922d90
slug: random-variables-binomial-and-poisson
title: Random variables, binomial and Poisson
summary: A **discrete random variable** X assigns a number from a list of separate possible values to
  each random outcome.
extractiveSummary: A **discrete random variable** X assigns a number from a list of separate possible
  values to each random outcome.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - probability-and-random-variables
tags:
- distilled-summary
- mathematics
- probability-and-random-variables
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem
  - college-algebra/exponential-functions/the-number-e-and-continuous-growth
  - statistics/probability-and-random-variables/probability-rules-and-independence
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores
  - statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Random variables, binomial and Poisson

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Probability and random variables on [Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/random-variables-binomial-and-poisson/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/random-variables-binomial-and-poisson.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **discrete random variable** X assigns a number from a list of separate possible values to each random outcome. Its **expected value** E[X] is its long-run average, and its **variance** measures how widely outcomes spread around that average. Picture a charity payout wheel that pays $0 half the time, $4 three-tenths of the time, and $10 one-fifth of the time: across many independent spins of the same wheel, the average payout settles near $3.20, while the variance (and its square root, the standard deviation) captures how widely individual spins ($0, $4, or $10) swing around $3.20. Three common counting models build on this idea: the **binomial** counts successes in a fixed number of trials (such as 5 free throws), the **geometric** counts trials until the first success (shooting until the first make), and the **Poisson** counts events over a fixed interval of time or space (such as hourly emergency calls at a call center, where the expected count λ equals the per-unit rate times the interval length). The exact assumptions each model needs appear in the rule and steps below.

## Core Rule

A discrete random variable X takes finitely many or countably infinitely many values: μ_{X} = E[X] = Σ x · P(X = x) when the sum converges absolutely (so E[X] is finite), and σ_{X}² = Var(X) = Σ (x − μ_{X})² · P(X = x) when E[X] is finite (giving a finite variance whenever E[X²] is finite). **Binomial(n, p)** (0 ≤ p ≤ 1): P(X = k) = C(n, k) p^{k}(1 − p)^{n − k} for k = 0, 1, …, n (0 otherwise, using the empty-product convention 0⁰ = 1 so P(X = 0) = 1 when p = 0 and P(X = n) = 1 when p = 1), μ = np, σ = √{np(1 − p)}. **Geometric(p)** (0 < p ≤ 1): P(X = k) = (1 − p)^{k − 1}p for k = 1, 2, 3, … (0 otherwise, with 0⁰ = 1 so P(X = 1) = 1 when p = 1), μ = [[1|p]]. **Poisson(λ)** (λ > 0, modeling counts over a fixed interval with a constant rate, independent counts in disjoint windows, and P(two or more events in a window of length h)/h → 0 as h → 0): P(X = k) = [[λ^{k} e^{−λ}|k!]] for k = 0, 1, 2, … (0 otherwise), μ = λ, σ = √{λ}. **Linear rules** (assuming finite means, and finite variances for the variance rules): E[aX + b] = aE[X] + b and Var(aX + b) = a²Var(X). For **independent** X and Y with finite moments: E[X ± Y] = E[X] ± E[Y] and Var(X ± Y) = Var(X) + Var(Y).

## Key Steps

1. Match the setting to its model: use E[X] and Var(X) directly for a small custom table. Use a Binomial model when counting successes in a fixed number n of independent binary trials with a constant success probability p, and use a Geometric model when counting independent binary trials with constant p (0 < p ≤ 1, since at p = 0 there is no finite trial of first success) until the first success. Use a Poisson model when counting events in a fixed interval of length t at a constant average rate r per unit (expected count λ = rt) with independent counts in disjoint subintervals and negligible simultaneous arrivals: for example, at an emergency call center, shrinking a window to a tiny fraction of a second h makes the chance of two or more calls arriving together shrink much faster than h itself (so P(two or more calls in length h)/h approaches 0 as h approaches 0).
2. Verify the Binomial conditions (BINS): Binary outcomes, Independent trials, fixed Number n, Same success probability p.
3. Substitute n, p, k (or λ, k) into the matching PMF formula and evaluate factorials and powers carefully.
4. For 'at least' or 'at most' wording, sum the matching k values or flip to 1 minus the shorter complement.
5. Verify that every probability lies in [0, 1] and that linear shifts/independent combinations follow Var(aX + b) = a²Var(X) and Var(X ± Y) = Var(X) + Var(Y).

## Watch Out

Using the binomial model when trials are not fixed in advance (for example, stopping at the first success in independent binary trials with constant positive p calls for a geometric model, and other stopping rules require different models) or when sampling without replacement from a small mixed population makes draws dependent because earlier outcomes change the conditional success probability on the next draw (even though the unconditional probability stays the same). Also, when subtracting two independent random variables X − Y, remember that variances ADD: Var(X − Y) = Var(X) + Var(Y), never subtract.

## Diagrams

![Pascal's triangle, rows 0 to 5; each entry is the sum of the two above it. Row 5: 1, 5, 10, 10, 5, 1, marked.](./assets/diagrams/random-variables-binomial-and-poisson-picture-1.svg)

## Connections

- **Interactive lesson:** [Random variables, binomial and Poisson on Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/random-variables-binomial-and-poisson/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/random-variables-binomial-and-poisson.md)
- **Previous in unit:** [Conditional probability and Bayes](./conditional-probability-and-bayes-theorem.md)
- **Next in unit:** [Uniform, normal models and z-scores](./uniform-normal-distributions-and-z-scores.md)
- **Builds on:** [The number e and continuous growth](../../college-algebra/exponential-functions/the-number-e-and-continuous-growth.md) — Using the natural base e in the Poisson probability distribution.
- **Builds on:** [Probability rules and independence](../../statistics/probability-and-random-variables/probability-rules-and-independence.md) — Multiplying independent trial probabilities across n fixed binomial steps.
- **Comes back in:** [Uniform, normal models and z-scores](../../statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md) — Extending random variable models from discrete counts to continuous density areas over intervals.
- **Comes back in:** [Two-sample and paired t-tests](../../statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests.md) — Adding variances of independent random variables to build the standard error of a difference of means.
