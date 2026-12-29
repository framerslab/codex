---
id: d38c3943-86e0-56b8-ab01-ec4212afcab9
slug: sampling-distributions-and-central-limit-theorem
title: Sampling distributions and the CLT
summary: 'Think of weighing individual apples from an orchard versus recording the average apple weight
  in each 36-apple crate: single apples vary widely in size from one to the next, yet the average weight
  per crate varies far...'
extractiveSummary: 'Think of weighing individual apples from an orchard versus recording the average apple
  weight in each 36-apple crate: single apples vary widely in size from one to the next, yet the average
  weight per crate varies far...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - inference-and-hypothesis-testing
tags:
- distilled-summary
- inference-and-hypothesis-testing
- mathematics
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores
  - statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Sampling distributions and the CLT

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Inference and hypothesis testing on [Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of weighing individual apples from an orchard versus recording the average apple weight in each 36-apple crate: single apples vary widely in size from one to the next, yet the average weight per crate varies far less from crate to crate and clusters around the orchard's true average. A **sampling distribution** captures that crate-to-crate fluctuation of a sample statistic such as the sample mean x̄ or sample proportion p̂ across repeated random samples, and its spread is measured by the **standard error**. Under the **Central Limit Theorem (CLT)**, when draws are independent and identically distributed from a population with finite, positive variance, the sampling distribution of x̄ (or p̂) becomes approximately normal as sample size n grows large enough, centered at the true population parameter.

## Core Rule

For independent random observations of size n (and approximately under simple random sampling without replacement from a finite population of size N with n ≤ 10% of N, where the exact standard deviation multiplies by the finite-population correction √{[[N − n|N − 1]]} when the population variance uses denominator N): **sample mean** x̄ has μ_{x̄} = μ and σ_{x̄} = [[σ|√{n}]] (exact for independent draws, approximate under the 10% condition); independent draws from a normal population give an exactly normal x̄, while for other populations with finite variance the sample size needed for approximate normality depends on the population distribution (n ≥ 30 is only a rough heuristic for moderately skewed data, not a guarantee). **Sample proportion** p̂ has μ_{p̂} = p and σ_{p̂} = √{[[p(1 − p)|n]]} (exact for independent draws, approximate under the 10% condition), commonly screened with the rule-of-thumb guidelines np ≥ 10 and n(1 − p) ≥ 10 (meeting these guidelines does not guarantee an accurate normal approximation for every tail probability being estimated).

## Key Steps

1. Distinguish parameter (a fixed population quantity such as μ, σ, or p, whether unknown, known from prior information, or specified by a null hypothesis) from statistic (a random value computed from a sample, such as x̄, s, or p̂).
2. Check independence: for independent draws (such as sampling with replacement or an independent process), use the independent-draw standard error directly; when taking a simple random sample without replacement from a finite population, the draws are dependent; checking n ≤ 10% of the population ensures the sampling fraction is small so dependence is weak and supports approximating the standard error with the independent-draw formula.
3. Check the normal approximation conditions for your target statistic (population normality or sample size for x̄; success-failure counts for p̂).
4. Compute the sampling distribution's center and standard error (applying the finite-population correction if sampling without replacement exceeds 10% of the population).
5. Standardize the observed statistic with z = [[statistic − parameter|SE]] and use the normal distribution to find the probability. When approximating a discrete count X or sample proportion p̂ = X/n with a continuous normal curve, you can optionally apply a half-count continuity correction: each integer count k occupies the continuous band [k − 0.5, k + 0.5], so P(X ≥ k) starts at continuous cutoff k − 0.5 (proportion-scale cutoff [[k − 0.5|n]], even though discrete p̂ itself takes only multiples of 1/n) and P(X ≤ k) ends at continuous cutoff k + 0.5 (proportion-scale cutoff [[k + 0.5|n]]).

## Watch Out

Dividing by the individual standard deviation σ instead of the standard error [[σ|√{n}]] when finding a probability about a sample mean x̄. Always ask: is the question about ONE individual x or about an AVERAGE x̄ of n items?

## Diagrams

![A table of the inputs n and the outputs SE (σ = 60): 1 gives 60, 9 gives 20, 36 gives 10, 100 gives 6 and 400 gives 3.](./assets/diagrams/sampling-distributions-and-central-limit-theorem-picture-1.svg)

![A table of the inputs n and the outputs SE (σ = 60): 1 gives 60, 9 gives 20, 36 gives 10, 100 gives 6 and 400 gives 3.](./assets/diagrams/sampling-distributions-and-central-limit-theorem-picture-2.svg)

## Connections

- **Interactive lesson:** [Sampling distributions and the CLT on Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem.md)
- **Next in unit:** [Confidence intervals: z and t models](./confidence-intervals-for-proportions-and-means.md)
- **Builds on:** [Uniform, normal models and z-scores](../../statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md) — Converting a normal sampling statistic into a z-score to find tail probabilities.
- **Builds on:** [Sampling bias and experimental design](../../statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design.md) — Requiring random sampling so the sampling distribution centers on the true parameter without bias.
- **Comes back in:** [Confidence intervals: z and t models](../../statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means.md) — Multiplying the sampling distribution's standard error by a critical value to build a margin of error.
