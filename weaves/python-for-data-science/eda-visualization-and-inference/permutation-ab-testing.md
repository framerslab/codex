---
id: c97fb786-8afe-51b6-bde8-3787af47e24a
slug: permutation-ab-testing
title: Permutation tests for A/B splits
summary: A **permutation test** evaluates whether an observed difference between two randomized groups
  A and B could plausibly arise by chance alone under the null hypothesis of no group effect.
extractiveSummary: A **permutation test** evaluates whether an observed difference between two randomized
  groups A and B could plausibly arise by chance alone under the null hypothesis of no group effect.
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
  - python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Permutation tests for A/B splits

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → EDA, visualization, and resampling on [Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/permutation-ab-testing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/permutation-ab-testing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **permutation test** evaluates whether an observed difference between two randomized groups A and B could plausibly arise by chance alone under the null hypothesis of no group effect. By pooling all outcomes, repeatedly shuffling the A/B labels **without replacement**, and recomputing the test statistic, you build an empirical null distribution and p-value without assuming bell-shaped data.

## Core Rule

Pre-specify the metric and two-sided alternative before inspecting data, shuffle group labels **without replacement** across the pooled outcomes, compute `(extreme_count + 1) / (B + 1)` for Monte Carlo permutations (or `extreme_count / N` when exhaustively enumerating all `N` assignments including the observed one), and report effect size alongside uncertainty.

## Key Steps

1. Pre-specify the metric, sample size, and two-sided alternative hypothesis before inspecting the data, and confirm group assignment was randomized.
2. Compute the observed test statistic (`obs = b.mean() - a.mean()`), concatenate both groups into `pooled = np.concatenate([a, b])`, and record `n_a = len(a)`.
3. Create one seeded generator before the loop (`rng = np.random.default_rng(seed)`), then repeat `B` times (for example, `B = 5,000`): shuffle `pooled` without replacement (`perm = rng.permutation(pooled)`) and compute `perm[n_a:].mean() - perm[:n_a].mean()`.
4. Compute the two-sided Monte Carlo p-value `(np.sum(np.abs(null_diffs) >= abs(obs)) + 1) / (B + 1)`; when `N` is small, you can compute an exact p-value via `scipy.stats.permutation_test`, noting that for an asymmetric null distribution SciPy's default `alternative="two-sided"` doubles the smaller one-sided tail probability (which can differ from counting `|T_perm| >= |T_obs|`), so pass a `statistic` returning `abs(b.mean() - a.mean())` with `alternative="greater"` to match the absolute-magnitude rule.
5. Report observed lift, bootstrap confidence interval, sample sizes, and p-value together; avoid stopping an A/B test early the first day `p < 0.05` appears because optional stopping inflates false positives.

## Watch Out

Two common A/B testing mistakes create false discoveries: first, peeking at the p-value every hour and stopping as soon as `p < 0.05` inflates the false-positive rate above 5% (optional stopping / p-hacking); second, confusing a p-value with `P(null hypothesis is true)`. A p-value is `P(data at least this extreme | null is true)`. Fix sample size in advance and evaluate practical lift alongside `p`.

## Diagrams

![Illustrative roughly symmetric histogram centered near 0 over Mean(B) - Mean(A) from -4 to 4 (1,315 synthetic shuffles), with a solid vertical rule at observed lift 3.5 in the right tail.](./assets/diagrams/permutation-ab-testing-picture-1.svg)

## Connections

- **Interactive lesson:** [Permutation tests for A/B splits on Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/permutation-ab-testing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/permutation-ab-testing.md)
- **Previous in unit:** [Monte Carlo and bootstrap intervals](./monte-carlo-and-bootstrap-intervals.md)
- **Builds on:** [Monte Carlo and bootstrap intervals](../../python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals.md) — Combining permutation p-values with bootstrap confidence intervals pairs significance with effect-size uncertainty.
