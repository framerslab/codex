---
id: 95c09cfc-bab9-549e-b897-e29fa140bca0
slug: residuals-r-squared-and-regression-inference
title: Residuals, R² and regression inference
summary: Think of scoring a weather forecast by checking how far each day's actual temperature landed
  above or below the prediction.
extractiveSummary: Think of scoring a weather forecast by checking how far each day's actual temperature
  landed above or below the prediction.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - regression-and-anova
tags:
- distilled-summary
- mathematics
- quarry-school
- regression-and-anova
- statistics
relationships:
  prerequisites: &id001
  - college-algebra/logarithmic-functions/what-a-logarithm-asks
  - statistics/regression-and-anova/correlation-and-least-squares-regression
  - statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/regression-and-anova/comparing-multiple-means-with-anova
  - machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Residuals, R² and regression inference

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Regression and ANOVA on [Quarry School](https://quarry.school/courses/statistics/regression-and-anova/residuals-r-squared-and-regression-inference/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Think of scoring a weather forecast by checking how far each day's actual temperature landed above or below the prediction. If those daily misses drift steadily warmer in summer and colder in winter, or swing wildly wider on stormy weeks than calm ones, the straight-line formula is leaving a real pattern behind. Checking the leftover misses also helps you judge how much of the day-to-day temperature variation the formula actually captures, and weighing the estimated trend against how uncertain that trend estimate is tells you whether the slope could be explained by random noise alone. In regression, each point's prediction error is its **residual** e = y − ŷ, graphing those errors in a **residual plot** looks for leftover curvature or changing spread, **R²** reports the share of y-variation explained by the line, and under the linear-model assumptions a **slope t-test** (df = n − 2) tests whether a hypothesized population slope β_{1} (commonly β_{1} = 0) is plausible.

## Core Rule

**Residual**: e_{i} = y_{i} − ŷ_{i} (for ordinary least squares with an intercept, Σ e_{i} = 0). **Sums of squares and coefficient of determination** (for OLS with an intercept and SST > 0): total variation SST = Σ (y_{i} − ȳ)² splits into explained regression variation SSR = Σ (ŷ_{i} − ȳ)² plus residual error SSE = Σ (y_{i} − ŷ_{i})², so SST = SSR + SSE and R² = [[SSR|SST]] = 1 − [[SSE|SST]] (which equals r² in simple linear regression with an intercept when Pearson r is defined). **Slope inference** (H_{0}: β_{1} = 0, df = n − 2): t = [[b_{1} − 0|SE_{b1}]] and confidence interval b_{1} ± t^{*}_{n − 2} · SE_{b1}, exact under **LINE** applied to the **model errors** conditional on x (Linear mean, Independent errors, Normal errors, Equal error variance) together with n > 2, variation in x (s_{x} > 0), positive model-error variance (σ² > 0), and SE_{b1} > 0 for the observed t-statistic to be defined.

## Key Steps

1. Compute residuals e_{i} = y_{i} − ŷ_{i} and plot e against x as a diagnostic: look for roughly patternless scatter around 0 with fairly steady vertical spread and no clear curve (a residual plot cannot prove randomness or constant error variance, but visible structure casts doubt on the linear model).
2. Check for outliers (large |e|) and high-leverage points (extreme x): refit without a suspect point to see whether it is influential.
3. If the scatter and residual plot bend clearly, consider a nonlinear model or try a log transformation: fit log(y) against x for an exponential relationship y = a · b^{x} with a > 0 and b > 0 (exponential growth for b > 1, exponential decay for 0 < b < 1, and constant for b = 1; in all three cases taking logarithms gives log(y) = log(a) + x · log(b), requiring all y > 0), or fit log(y) against log(x) for a power law y = a · x^{p} (taking logarithms gives log(y) = log(a) + p · log(x) for a > 0 and x > 0, which is linear in log(x) and requires all x > 0 and y > 0), and recheck the LINE diagnostics on the transformed fit.
4. Interpret R² on the scale of the response you actually fit: for a linear fit of y on x, say 'R² × 100% of the variation in [y] is explained by the linear regression on [x]'; for a log-response fit of log(y), R² is the fraction of variation explained in log(y), not in the original y.
5. Complete the remaining LINE checks for slope inference: verify independence of errors (I) from the study design (random sampling or random assignment, with no unmodeled time-series or cluster dependence), and inspect a histogram or box plot of the residuals to check approximate normality (N: especially important when n is small; a roughly symmetric, unimodal shape without strong skew or extreme outliers supports normality).

## Watch Out

Trusting a high R² (such as 0.90) without inspecting the residual plot. A clearly curved relationship can produce a high R² for a straight line while giving systematically biased predictions at both ends and the middle.

## Diagrams

![The graph of y = 0 for x from 0 to 8.](./assets/diagrams/residuals-r-squared-and-regression-inference-picture-1.svg)

## Connections

- **Interactive lesson:** [Residuals, R² and regression inference on Quarry School](https://quarry.school/courses/statistics/regression-and-anova/residuals-r-squared-and-regression-inference/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md)
- **Previous in unit:** [Correlation and least-squares regression](./correlation-and-least-squares-regression.md)
- **Next in unit:** [Comparing multiple means with ANOVA](./comparing-multiple-means-with-anova.md)
- **Builds on:** [What a logarithm asks](../../college-algebra/logarithmic-functions/what-a-logarithm-asks.md) — Taking base-10 logarithms to linearize exponential growth and exponentiating to back-transform predictions.
- **Builds on:** [Correlation and least-squares regression](../../statistics/regression-and-anova/correlation-and-least-squares-regression.md) — Using predicted values from the least-squares regression line to compute residuals and R-squared.
- **Builds on:** [Hypothesis tests, p-values and errors](../../statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md) — Applying the t-test and confidence interval framework to test whether true population slope differs from zero.
- **Comes back in:** [Comparing multiple means with ANOVA](../../statistics/regression-and-anova/comparing-multiple-means-with-anova.md) — Partitioning total sum of squares into explained model variation and unexplained error variation.
- **Comes back in:** [Linear regression and descent](../../machine-learning/ml-workflow-and-linear-models/linear-regression-and-gradient-descent.md) — Residual plots diagnose nonlinearity, outliers, and non-constant spread, while R-squared measures variance explained (and a high R-squared alone does not rule out a curved fit).
