---
id: 85424e24-dd7e-527a-9838-c5ef363414b6
slug: confidence-intervals-for-proportions-and-means
title: 'Confidence intervals: z and t models'
summary: Picture tossing a ring around a random sample estimate to catch a fixed, unknown population target
  on the ground.
extractiveSummary: Picture tossing a ring around a random sample estimate to catch a fixed, unknown population
  target on the ground.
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
  - statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Confidence intervals: z and t models

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Inference and hypothesis testing on [Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture tossing a ring around a random sample estimate to catch a fixed, unknown population target on the ground. Each new random sample supplies a new center, and when the standard error is estimated from the data (as in t-intervals and proportion z-intervals), the ring's width can change from sample to sample too, while the population value itself stays fixed. A **confidence interval** is that ring, giving a range of plausible values for the unknown target; the symmetric **z-intervals** and **t-intervals** taught in this lesson start at your sample estimate and extend left and right by one **margin of error** (other confidence intervals outside this lesson can be asymmetric). In a 95% confidence interval procedure, the ring width is chosen so the intended long-run capture rate across repeated random samples is 95% (exact under idealized conditions, and approximate for some procedures); the specific formulas for proportions and means, along with when each formula applies, are laid out in the rule below.

## Core Rule

**One-proportion z-interval** (nominal C% confidence, approximate coverage): p̂ ± z^{*} √{[[p̂(1 − p̂)|n]]}, requiring a random sample with independent observations (or n ≤ 10% of the population as a rule of thumb when sampling without replacement) and large success-failure counts (np̂ ≥ 10 and n(1 − p̂) ≥ 10); when a sample takes a large fraction of a finite population, a finite-population correction adjusts the standard error but does not by itself justify a normal approximation (for example, sampling 99 of 100 people when exactly 50 have the trait yields only two possible sample proportions, 49/99 and 50/99, even though both observed counts exceed 10). **One-mean z-interval (known σ)**: x̄ ± z^{*} · [[σ|√{n}]], used only when the population standard deviation σ is known; it has exact C% coverage for independent observations from a normal population, and approximate C% coverage when observations are independent (or sampled without replacement under the 10% condition) and either the population is roughly normal or the sample is large enough for a population with finite, positive variance for the normal approximation to hold closely. **One-mean t-interval (unknown σ)**: requiring n ≥ 2 (so s and df = n − 1 ≥ 1 are defined) and s > 0 for a well-defined t statistic, x̄ ± t^{*}_{df} · [[s|√{n}]] with df = n − 1, which has exact C% coverage for n ≥ 2 independent observations from a normal population with positive variance σ² > 0; for approximate C% coverage, observations must be independent (or sampled without replacement under the 10% condition, which supports treating draws as approximately independent) and either the population is roughly normal or the sample is large enough for a population with finite, positive variance (even if skewed) for coverage to approach the nominal level (severe skew or outliers can make the approximation poor at smaller sample sizes). **Sample size for proportion ME**: n ≥ ([[z^{*}|ME]])² p^{*}(1 − p^{*}) (round up to the least integer that meets the bound). This bounds the planning margin of error evaluated at p^{*}; if p^{*} is a prior estimate, the realized z-interval half-width (margin of error) after sampling can still exceed ME if p̂(1 − p̂) > p^{*}(1 − p^{*}), whereas choosing p^{*} = 0.5 guarantees a worst-case bound of at most ME on the half-width (and at most 2 · ME on the full interval width) because p̂(1 − p̂) ≤ 0.25.

## Key Steps

1. Identify the parameter and whether σ is known: proportion p or mean μ with known σ uses z^{*}, while mean μ with unknown σ (the usual case) uses t^{*} with df = n − 1.
2. Check conditions: random sample with independent draws (or the 10% rule of thumb when sampling without replacement), and either np̂ ≥ 10 and n(1 − p̂) ≥ 10 (for p) or, for μ, a roughly normal population (especially at small n, checking the sample for severe skew or outliers) or, for a population with finite, positive variance, a sample large enough for approximate z or t coverage (severe skew or outliers can require a much larger sample).
3. Read the critical value from a t-table (such as the reference table below) or statistical software: match the confidence level C% column (which leaves [[1 − C/100|2]] in each tail, so C = 95 leaves 0.025, or 2.5%, per tail) with the row for df = n − 1 (or the ∞ row for z^{*}: 1.645 for 90%, 1.960 for 95%, 2.576 for 99%). For example, for the n = 25 coffee bags at 95% confidence, go to row df = 25 − 1 = 24 and the 95% CI column to read t^{*}_{24} = 2.064.
4. Compute SE and Margin of Error ME = (critical value) × SE, then form estimate ± ME.
5. Interpret properly: 'We are C% confident that the interval [L, U] captures the true population [parameter in context].'

## Watch Out

Saying 'there is a 95% probability that μ lies inside [247.87, 256.13]' or '95% of individual coffee bags weigh between 247.87 g and 256.13 g'. The true parameter μ is fixed (either inside or outside this one interval), and the interval estimates the population MEAN, never individual items.

## Diagrams

![A number line with the interval \[247.87, 256.13\] marked, and a tick at 247.87, 252 and 256.13.](./assets/diagrams/confidence-intervals-for-proportions-and-means-picture-1.svg)

## Connections

- **Interactive lesson:** [Confidence intervals: z and t models on Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means.md)
- **Previous in unit:** [Sampling distributions and the CLT](./sampling-distributions-and-central-limit-theorem.md)
- **Next in unit:** [Hypothesis tests, p-values and errors](./hypothesis-testing-p-values-and-errors.md)
- **Builds on:** [Sampling distributions and the CLT](../../statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem.md) — Multiplying the sampling distribution's standard error by a critical value to build a margin of error.
- **Comes back in:** [Hypothesis tests, p-values and errors](../../statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md) — Connecting a two-sided hypothesis test at level alpha with whether the null value sits outside the (1 - alpha) confidence interval.
