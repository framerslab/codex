---
id: 88deaa61-bef0-5b12-ae95-ff40d574da04
slug: hypothesis-testing-p-values-and-errors
title: Hypothesis tests, p-values and errors
summary: 'Picture a jury trial that starts with a default presumption of innocence and can make two kinds
  of mistakes: convicting an innocent defendant (a false alarm) or acquitting a guilty defendant (missing
  a real offense).'
extractiveSummary: 'Picture a jury trial that starts with a default presumption of innocence and can make
  two kinds of mistakes: convicting an innocent defendant (a false alarm) or acquitting a guilty defendant
  (missing a real offense).'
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
  - statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem
  - statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests
  - statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data
  - statistics/regression-and-anova/residuals-r-squared-and-regression-inference
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Hypothesis tests, p-values and errors

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Inference and hypothesis testing on [Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a jury trial that starts with a default presumption of innocence and can make two kinds of mistakes: convicting an innocent defendant (a false alarm) or acquitting a guilty defendant (missing a real offense). A **hypothesis test** uses that same default-and-error structure to weigh sample evidence against a baseline claim called the **null hypothesis** in favor of a competing **alternative hypothesis**. Before looking at the data you choose a **significance level** (a rejection cutoff), then compute a **p-value** measuring how often the baseline null model would produce sample evidence at least as strong against the null claim as what you observed, in the direction of the alternative, and reject the baseline claim when the p-value falls at or below your cutoff. As in a trial, every decision balances a **Type I error** (false alarm), a **Type II error** (missing a real effect), and **statistical power** (the chance of catching a real effect); the exact symbols, formulas, and error bounds appear in the rule below.

## Core Rule

Set H_{0} and H_{a} before looking at data: a two-sided test (H_{a}: ≠) uses an equality null (H_{0}: =), while a one-sided test uses a composite null (H_{0}: ≤ against H_{a}: >, or H_{0}: ≥ against H_{a}: <) covering all values on the non-alternative side, with the boundary value p_{0} or μ_{0} setting the reference tail. Compute **one-proportion z** = [[p̂ − p_{0}|√{p_{0}(1 − p_{0})/n}]] (requiring 0 < p_{0} < 1 so the denominator is positive; at p_{0} = 0 or 1, z is undefined) or **one-mean t** = [[x̄ − μ_{0}|s/√{n}]] (df = n − 1, requiring s > 0 so the estimated standard error is positive; if all observations are identical, s = 0 and t is undefined). **Decision**: if p-value ≤ α, reject H_{0} (the result meets the chosen significance cutoff α; the strength of the evidence for H_{a} depends on the size of the p-value and the validity of the model assumptions); if p-value > α, fail to reject H_{0}. A valid level-α test keeps the rejection probability at most α at every null parameter value: for a simple null, exact size α means that probability equals α, whereas for a composite null, exact size α means the supremum (the least upper bound on the rejection probabilities over all null parameter values, which may be approached without being attained) is α while the probability at a specific interior null value can be strictly below α. **Power** at a specified alternative distribution = 1 − β = P(reject H_{0} | the specified alternative holds, naming both the alternative parameter and any nuisance parameters it depends on, such as both μ and true σ for a one-sample t-test).

## Key Steps

1. State H_{0} (with =, or for a one-sided test a composite null such as ≤ or ≥ evaluated at its boundary) and H_{a} (with <, >, or ≠) strictly in terms of population parameters (p or μ), never sample statistics (p̂ or x̄), and pick α (such as 0.05).
2. Verify random sampling, independence (if sampling without replacement from a finite population, check the 10% condition so the independent-draw approximation is close; for independent trials such as sampling with replacement or an explicitly modeled independent Bernoulli process, the 10% condition is not needed), and distributional conditions: for a one-proportion z-test, check expected null counts np_{0} ≥ 10 and n(1 − p_{0}) ≥ 10; for a one-mean t-test (as in the preceding lesson on confidence intervals), check that either the population is roughly normal (inspecting the sample for strong skew or outliers, especially at smaller n) or, for a population with finite positive variance, n is large enough to support approximate t inference.
3. Compute the test statistic (z using p_{0} in SE_{0}, or t using s / √{n} with df = n − 1).
4. Compare the test statistic to its critical value or compute the p-value matching the tail direction of H_{a}. Using the standard normal left-tail area Φ(z): for a lower-tailed test (<), the p-value is Φ(z) directly and the α cutoff is the z-value with left-tail area α; for an upper-tailed test (>), the p-value is 1 − Φ(z) and the α cutoff has left-tail area 1 − α; for a two-sided test (≠), the p-value is 2 · (1 − Φ(|z|)) and you reject when |z| ≥ z^{*} = Φ⁻¹(1 − α/2) (where Φ⁻¹(q) denotes the z-score with cumulative left-tail area q in a standard normal table), meaning either z ≤ −z^{*} or z ≥ +z^{*} (for example, at α = 0.05, both z ≤ −1.960 and z ≥ +1.960 lie in the rejection region; use the unrounded cutoff for boundary decisions). For a t-test, look up the critical value in a t-table at df = n − 1, or enter the observed t and df = n − 1 into a calculator or software t-distribution function to compute the upper-tail probability P(T_{df} ≥ t), lower-tail probability P(T_{df} ≤ t), or two-sided probability 2 · P(T_{df} ≥ |t|). (Note that the t reference p-value is exact for independent, identically distributed normal observations with positive variance and is an approximation when sampling without replacement from a finite population, as in the tea-box exercise below, while the one-proportion z-test p-value is an approximation to a discrete distribution.)
5. Compare p-value to α (or the test statistic to its critical value) and write the conclusion in context: reject H_{0} or fail to reject H_{0} (never 'accept' H_{0} as true).

## Watch Out

Confusing the p-value with P(H_{0} is true | data): the p-value is P(test statistic at least as extreme as observed, in the direction of H_{a} | null reference distribution derived from the null model), whereas computing a posterior probability for H_{0} via Bayes' Theorem additionally requires prior probabilities over hypotheses and a model for the data under competing alternatives.

## Diagrams

![Every hypothesis test lands in one of four cells linking reality (H0 true or false) with your decision; for a valid level-α test, the Type I error probability P(reject H0 | H0 true) is at most α at each null parameter value (exact size α means the supremum of those null rejection probabilities is α), and the adjacent cell has the complementary probability.](./assets/diagrams/hypothesis-testing-p-values-and-errors-picture-1.svg)

## Connections

- **Interactive lesson:** [Hypothesis tests, p-values and errors on Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md)
- **Previous in unit:** [Confidence intervals: z and t models](./confidence-intervals-for-proportions-and-means.md)
- **Next in unit:** [Two-sample and paired t-tests](./two-sample-and-paired-t-tests.md)
- **Builds on:** [Conditional probability and Bayes](../../statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md) — Distinguishing P(data | H0) from P(H0 | data) so p-values are not inverted into posterior probabilities.
- **Builds on:** [Confidence intervals: z and t models](../../statistics/inference-and-hypothesis-testing/confidence-intervals-for-proportions-and-means.md) — Connecting a two-sided hypothesis test at level alpha with whether the null value sits outside the (1 - alpha) confidence interval.
- **Comes back in:** [Two-sample and paired t-tests](../../statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests.md) — Setting up null and alternative hypotheses and judging test statistics against significance level alpha.
- **Comes back in:** [Chi-square tests for categorical data](../../statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data.md) — Comparing a right-tail p-value from the test statistic against alpha to decide whether to reject H0.
- **Comes back in:** [Residuals, R² and regression inference](../../statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md) — Applying the t-test and confidence interval framework to test whether true population slope differs from zero.
