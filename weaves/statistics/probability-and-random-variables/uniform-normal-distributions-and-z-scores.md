---
id: d0e1c81a-85c3-5791-a464-ec660112b59c
slug: uniform-normal-distributions-and-z-scores
title: Uniform, normal models and z-scores
summary: The **continuous random variables** taught here take values across an interval and have a probability
  density curve (PDF), so probability equals **area** under the PDF rather than positive probability at
  a single point.
extractiveSummary: The **continuous random variables** taught here take values across an interval and
  have a probability density curve (PDF), so probability equals **area** under the PDF rather than positive
  probability at a single point.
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
  - statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation
  - statistics/probability-and-random-variables/random-variables-binomial-and-poisson
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem
  - statistics/regression-and-anova/correlation-and-least-squares-regression
  - machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Uniform, normal models and z-scores

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Probability and random variables on [Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The **continuous random variables** taught here take values across an interval and have a probability density curve (PDF), so probability equals **area** under the PDF rather than positive probability at a single point. A rider whose arrival time is uniformly distributed across a 12-minute shuttle cycle has a waiting time modeled by a flat **uniform distribution** over [0, 12], while a symmetric bell-shaped **normal distribution** (centered at μ with spread σ) may fit a battery lifetime distribution, with more observations making the underlying shape easier to see. Converting any value into a **z-score** counts how many standard deviations it sits from the mean: the **Empirical Rule** gives quick approximations (about 68%, 95%, and 99.7%) at 1, 2, and 3 standard deviations, and the standard normal table in this lesson gives cumulative probabilities for listed z-scores from −2 to +2 (while full tables or software handle other cutoffs and percentiles).

## Core Rule

**Uniform[a, b]** (for a < b): height = [[1|b − a]] on [a, b] (0 outside), and for a ≤ c ≤ d ≤ b, P(c ≤ X ≤ d) = [[d − c|b − a]]. **Normal N(μ, σ)** (for σ > 0): **z-score** z = [[x − μ|σ]] and inverse x = μ + zσ. **Empirical Rule**: about 68% within μ ± 1σ, 95% within μ ± 2σ, and 99.7% within μ ± 3σ. Standard normal tables vary by layout (some list left-tail areas P(Z ≤ z), others list upper-tail areas P(Z ≥ z) or central areas between 0 and z); when a table lists left-tail areas P(Z ≤ z), the right-tail area is 1 − P(Z ≤ z).

## Key Steps

1. Sketch the interval and identify the model: a constant density on [a, b] specifies a Uniform[a, b] model; use a Normal(μ, σ) model when the problem specifies normality or when there is evidence that a normal curve fits the data (a symmetric bell shape alone does not guarantee normality).
2. For a Uniform[a, b] interval [c, d] inside [a, b] (so a ≤ c ≤ d ≤ b), compute width divided by total span: [[d − c|b − a]].
3. For a Normal probability, standardize each boundary with z = [[x − μ|σ]] and mark whether you need left area, right area (1 − left area), or between area.
4. Use the Empirical Rule (about 68%, 95%, and 99.7%) for bands extending 1, 2, or 3 standard deviations from the mean (at z = 0, normal symmetry gives P(Z ≤ 0) = P(Z ≥ 0) = 0.50 exactly), or read the left-tail area P(Z ≤ z) from a standard normal table (such as the reference table below) or statistical calculator: subtract from 1 for a right-tail area, and subtract the lower boundary's left-tail area from the upper boundary's left-tail area for a between-area P(z_{1} ≤ Z ≤ z_{2}) = P(Z ≤ z_{2}) − P(Z ≤ z_{1}).
5. For an inverse-normal problem (given a left-tail percentile, find x), locate the target left-tail area inside the standard normal table to read its matching z-score (when a target area lies within the table's listed range but has no exact match, pick the nearest entry for an approximate z-score; when the target lies outside the table's range or higher precision is needed, use a fuller table or an inverse-normal calculator, since an abbreviated table stopping at z = 2 would badly underestimate the 99.99th percentile z ≈ 3.719), then compute x = μ + zσ.

## Watch Out

Reading the left-tail area P(Z ≤ z) directly from a standard normal table when the question asks for 'greater than' (right tail, which equals 1 − P(Z ≤ z)), or applying the Empirical Rule (68%, 95%, and 99.7%) to strongly skewed data where the normal curve does not fit.

## Diagrams

![A number line with the interval \[−2, 2\] marked, and a tick at −3, −2, −1, 0, 1, 2 and 3.](./assets/diagrams/uniform-normal-distributions-and-z-scores-picture-1.svg)

## Connections

- **Interactive lesson:** [Uniform, normal models and z-scores on Quarry School](https://quarry.school/courses/statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md)
- **Previous in unit:** [Random variables, binomial and Poisson](./random-variables-binomial-and-poisson.md)
- **Builds on:** [Mean, median, IQR and standard deviation](../../statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation.md) — Using mean and standard deviation as the center and spread parameters that define a normal curve.
- **Builds on:** [Random variables, binomial and Poisson](../../statistics/probability-and-random-variables/random-variables-binomial-and-poisson.md) — Extending random variable models from discrete counts to continuous density areas over intervals.
- **Comes back in:** [Sampling distributions and the CLT](../../statistics/inference-and-hypothesis-testing/sampling-distributions-and-central-limit-theorem.md) — Converting a normal sampling statistic into a z-score to find tail probabilities.
- **Comes back in:** [Correlation and least-squares regression](../../statistics/regression-and-anova/correlation-and-least-squares-regression.md) — Expressing Pearson correlation r as the average product of standardized z-scores.
- **Comes back in:** [Preprocessing and ML pipelines](../../machine-learning/ml-workflow-and-linear-models/preprocessing-encoding-and-pipelines.md) — StandardScaler applies z-score standardization (x - mean) / std so features share zero mean and unit variance.
