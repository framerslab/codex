---
id: 07dd7675-3cd8-5ee5-b1fc-5fc474142fe1
slug: two-sample-and-paired-t-tests
title: Two-sample and paired t-tests
summary: 'Think of three everyday comparisons: timing the same runners in both a new shoe and an old shoe
  and subtracting in the same named order for every runner (New minus Old) to cancel out stable runner-to-runner
  speed...'
extractiveSummary: 'Think of three everyday comparisons: timing the same runners in both a new shoe and
  an old shoe and subtracting in the same named order for every runner (New minus Old) to cancel out stable
  runner-to-runner speed...'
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
  - statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design
  - statistics/probability-and-random-variables/random-variables-binomial-and-poisson
  - statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data
  - statistics/regression-and-anova/comparing-multiple-means-with-anova
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Two-sample and paired t-tests

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Inference and hypothesis testing on [Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of three everyday comparisons: timing the same runners in both a new shoe and an old shoe and subtracting in the same named order for every runner (New minus Old) to cancel out stable runner-to-runner speed differences (while randomizing which shoe each runner tests first helps prevent practice, fatigue, or order effects); comparing average seedling growth between two separate groups of plants given different soils; and comparing the click-through rates of two separate groups of website visitors shown different button layouts. How your data are measured and how the study is designed determine which test fits: a **matched-pairs t-test** turns paired quantitative measurements into a single list of differences and runs a one-sample t-test on them, an **independent two-sample t-test** compares quantitative averages across two separate groups, and a **two-proportion z-test** compares categorical success rates across two separate groups (formulas and notation are in the rule below).

## Core Rule

**Two-proportion z-test** (H_{0}: p_{1} = p_{2}, where group i has x_{i} successes in n_{i} observations and p̂_{i} = [[x_{i}|n_{i}]]): z = [[p̂_{1} − p̂_{2}|√{p̂_{c}(1 − p̂_{c})(1/n_{1} + 1/n_{2})}]] with pooled p̂_{c} = [[x_{1} + x_{2}|n_{1} + n_{2}]] (requiring 0 < p̂_{c} < 1 so the pooled standard error is positive; if all observations are successes or all are failures, z is undefined); unpooled CI is (p̂_{1} − p̂_{2}) ± z^{*} √{[[p̂_{1}(1 − p̂_{1})|n_{1}]] + [[p̂_{2}(1 − p̂_{2})|n_{2}]]}. **Independent two-sample t** (requiring n_{1} ≥ 2 and n_{2} ≥ 2 to compute both sample variances, for hypothesized difference Δ_{0}, commonly Δ_{0} = 0): t = [[(x̄_{1} − x̄_{2}) − Δ_{0}|√{s_{1}²/n_{1} + s_{2}²/n_{2}}]] and CI (x̄_{1} − x̄_{2}) ± t^{*}_{df} √{[[s_{1}²|n_{1}]] + [[s_{2}²|n_{2}]]}, (requiring at least one positive sample variance so √{s_{1}²/n_{1} + s_{2}²/n_{2}} > 0; if both s_{1} = 0 and s_{2} = 0, t is undefined), with conservative df = min(n_{1} − 1, n_{2} − 1) by hand or Welch df = [[(v_{1} + v_{2})²|v_{1}²/(n_{1} − 1) + v_{2}²/(n_{2} − 1)]] (where v_{i} = [[s_{i}²|n_{i}]]) in software. **Matched-pairs t** (requiring n ≥ 2 complete pairs to compute s_{d}, for hypothesized mean difference μ_{d,0}, commonly μ_{d,0} = 0): form within-pair differences in a consistent order, such as d_{i} = x_{2i} − x_{1i} (After minus Before) with sample mean d̄ and sample standard deviation s_{d}, then compute t = [[d̄ − μ_{d,0}|s_{d}/√{n}]] (requiring s_{d} > 0; if all paired differences are identical, s_{d} = 0 and t is undefined) and CI d̄ ± t^{*}_{n − 1} · [[s_{d}|√{n}]] with df = n − 1.

## Key Steps

1. Check the variable type and design first: categorical success rates from two independent groups → two-proportion z-test (paired binary outcomes require a different paired categorical test not covered here); quantitative means → t-test.
2. For means, inspect the study design: same units measured twice or deliberately matched pairs → paired t-test; two completely separate random groups → independent two-sample t-test.
3. For a paired t-test, verify that the paired differences d_{i} are independent across pairs (check how the pairs were sampled and ensure pairs do not share a common cluster or other source of dependence; random assignment of treatments within each pair does not by itself establish independence between pairs), take differences d_{i} first, and check distributional conditions on the differences (the exact t_{n − 1} reference assumes independent, identically distributed normal differences with positive variance; for approximate inference check for strong skew or outliers relative to n); use df = n − 1 (number of pairs minus 1).
4. For a two-sample t-test, verify that observations are independent within each group and that the two groups are independent of each other, and satisfy normality or sample-size checks in each group; use Welch's SE = √{[[s_{1}²|n_{1}]] + [[s_{2}²|n_{2}]]} with conservative df = min(n_{1} − 1, n_{2} − 1) by hand or the Welch df formula in software.
5. For a two-proportion z-test, verify independent observations within and between the two groups, check that pooled expected successes and failures (n_{1}p̂_{c}, n_{1}(1 − p̂_{c}), n_{2}p̂_{c}, n_{2}(1 − p̂_{c})) are at least 10 in each group, and pool p̂_{c} ONLY for the hypothesis test (for a two-proportion confidence interval, check at least 10 observed successes and 10 observed failures in each group and use unpooled p̂_{1} and p̂_{2}).

## Watch Out

Running an independent two-sample t-test on paired before-and-after measurements (or vice versa). Look strictly at HOW the data was collected; never pick the test based on which one yields a smaller p-value.

## Diagrams

![Values compared in marked rows](./assets/diagrams/two-sample-and-paired-t-tests-picture-1.svg)

## Connections

- **Interactive lesson:** [Two-sample and paired t-tests on Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests.md)
- **Previous in unit:** [Hypothesis tests, p-values and errors](./hypothesis-testing-p-values-and-errors.md)
- **Next in unit:** [Chi-square tests for categorical data](./chi-square-tests-for-categorical-data.md)
- **Builds on:** [Sampling bias and experimental design](../../statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design.md) — Using matched pairs as the tightest form of experimental blocking to cancel subject-to-subject noise.
- **Builds on:** [Random variables, binomial and Poisson](../../statistics/probability-and-random-variables/random-variables-binomial-and-poisson.md) — Adding variances of independent random variables to build the standard error of a difference of means.
- **Builds on:** [Hypothesis tests, p-values and errors](../../statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md) — Setting up null and alternative hypotheses and judging test statistics against significance level alpha.
- **Comes back in:** [Comparing multiple means with ANOVA](../../statistics/regression-and-anova/comparing-multiple-means-with-anova.md) — Generalizing two-group mean comparison to three or more groups while holding overall Type I error at alpha.
