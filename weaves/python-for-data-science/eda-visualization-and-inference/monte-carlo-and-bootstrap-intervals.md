---
id: 7eaf7961-0db2-5e98-95d6-424916db9546
slug: monte-carlo-and-bootstrap-intervals
title: Monte Carlo and bootstrap intervals
summary: '**Monte Carlo simulation** approximates probabilities and uncertainty by running thousands of
  repeatable random trials with a seeded NumPy generator (`np.random.default_rng(seed)`).'
extractiveSummary: '**Monte Carlo simulation** approximates probabilities and uncertainty by running thousands
  of repeatable random trials with a seeded NumPy generator (`np.random.default_rng(seed)`).'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - eda-visualization-and-inference
tags:
- computing
- distilled-summary
- eda-visualization-and-inference
- python-for-data-science
- quarry-school
relationships:
  prerequisites: &id001
  - python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting
  - python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg
  - python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/eda-visualization-and-inference/permutation-ab-testing
  - python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Monte Carlo and bootstrap intervals

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → EDA, visualization, and resampling on [Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Monte Carlo simulation** approximates probabilities and uncertainty by running thousands of repeatable random trials with a seeded NumPy generator (`np.random.default_rng(seed)`). **Bootstrap resampling** draws samples of size `n` **with replacement** from your observed data to estimate the sampling distribution and percentile confidence interval of many statistics (including medians, ratios, and quantiles) without assuming normality.

## Core Rule

Seed a local `rng = np.random.default_rng(seed)` for repeatability, resample `n` observations **with replacement** (`replace=True`) matching the original sample size `n`, and use `np.percentile(stats, [2.5, 97.5])` for a 95% bootstrap interval only when the original sample represents the target population.

## Key Steps

1. Check first that the observed sample is a representative, independent draw from the target population and avoid standard bootstrap for boundary statistics like `min` or `max`.
2. Create an explicit generator with `rng = np.random.default_rng(42)` instead of mutating legacy global `np.random.seed`.
3. Vectorize `B` bootstrap resamples (for example, `B = 5,000`) in one call: `draws = rng.choice(sample, size=(5000, len(sample)), replace=True)`.
4. Compute the statistic along `axis=1` (`boots = np.median(draws, axis=1)`) instead of a Python loop.
5. Read the 95% percentile confidence interval from the 2.5th and 97.5th percentiles with `lo, hi = np.percentile(boots, [2.5, 97.5])`.

## Watch Out

Increasing the number of bootstrap resamples from `B = 1,000` to `B = 100,000` does not make your sample size larger or shrink the true uncertainty; it only makes the Monte Carlo approximation of the same interval smoother. Equally critical: bootstrapping a convenience sample (such as voluntary online poll responses) can yield a narrow interval when `n` is large while missing the population target due to selection bias.

## Diagrams

![Illustrative bar histogram titled Example: bootstrap medians (95% CI) peaking at med 50 with 420 of 1,528 synthetic resamples, bounded by vertical rules at 44 and 56.](./assets/diagrams/monte-carlo-and-bootstrap-intervals-picture-1.svg)

## Connections

- **Interactive lesson:** [Monte Carlo and bootstrap intervals on Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals.md)
- **Previous in unit:** [Bivariate plots, log scales, jitter](./bivariate-plots-scales-and-overplotting.md)
- **Next in unit:** [Permutation tests for A/B splits](./permutation-ab-testing.md)
- **Builds on:** [Vectorization, broadcasting, and dot](../../python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg.md) — Computing resample statistics across axis=1 on a 2D NumPy matrix avoids slow Python loops.
- **Builds on:** [Univariate EDA and distributions](../../python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions.md) — Bootstrap resampling visualizes the empirical distribution of medians and quantiles to form intervals.
- **Comes back in:** [Permutation tests for A/B splits](../../python-for-data-science/eda-visualization-and-inference/permutation-ab-testing.md) — Combining permutation p-values with bootstrap confidence intervals pairs significance with effect-size uncertainty.
- **Comes back in:** [Sampling bias, paradox, and ethics](../../python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics.md) — Auditing selection and survivorship bias checks whether the sample actually represents the target population.
