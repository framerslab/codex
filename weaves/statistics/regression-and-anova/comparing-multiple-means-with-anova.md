---
id: f597a913-dadc-5383-bdb2-c31974ad3181
slug: comparing-multiple-means-with-anova
title: Comparing multiple means with ANOVA
summary: Imagine comparing test scores across three classrooms.
extractiveSummary: Imagine comparing test scores across three classrooms.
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
  - statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests
  - statistics/regression-and-anova/residuals-r-squared-and-regression-inference
  requires: *id001
  references:
  - college-algebra
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Comparing multiple means with ANOVA

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Regression and ANOVA on [Quarry School](https://quarry.school/courses/statistics/regression-and-anova/comparing-multiple-means-with-anova/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/regression-and-anova/comparing-multiple-means-with-anova.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Imagine comparing test scores across three classrooms. If the three class averages sit far apart while students inside each classroom cluster tightly around their own class average, that gap stands out clearly; if scores inside each classroom spread out widely, the same gap between averages could easily be random noise. **One-way ANOVA** (Analysis of Variance) turns that comparison into a single hypothesis test of whether two or more population means (most commonly three or more) are all equal, avoiding the piled-up false alarms of repeated t-tests under independent observations within and across groups. It measures that signal-to-noise comparison with the **F-statistic**, dividing the **between-group mean square** MSB (measuring how much the group averages spread apart, weighted by group size) by the **within-group mean square** MSW (measuring typical variation inside the groups, defined precisely in the rule below), so larger values of F provide stronger evidence that the group means differ.

## Core Rule

For k ≥ 2 groups and total N > k observations: H_{0}: μ_{1} = μ_{2} = ⋯ = μ_{k} vs H_{a}: at least two population means differ. **SST = SSB + SSW**, where **SSB** = Σ n_{j}(ȳ_{j} − ȳ)² and **SSW** = Σ Σ (y_{ij} − ȳ_{j})², with **MSB** = [[SSB|k − 1]], **MSW** = [[SSW|N − k]], and **F** = [[MSB|MSW]] (finite F-ratio requiring MSW > 0; right-tailed omnibus (one overall test of all k means at once) test with df_{1} = k − 1 and df_{2} = N − k). Exact F-distribution conditions: independent normal errors within and across groups with a common positive variance σ² (in practice, independent observations, approximate normality within each group, and roughly equal group variances).

## Key Steps

1. State H_{0}: all k population means are equal, and H_{a}: at least two population means differ (never 'all means differ').
2. Assess ANOVA assumptions: independent errors within and across groups (supported by random sampling or assignment), approximate normality within each group (no severe skew or outliers), and comparable population variances (as a rough rule of thumb when each group has at least two observations, check that the largest sample SD is at most about twice the smallest).
3. Compute each group mean ȳ_{j} and the grand mean ȳ = [[Σ n_{j}ȳ_{j}|N]] (the overall average of all N observations, which equals the plain average of the group means whenever group sizes are equal), then compute SSB = Σ n_{j}(ȳ_{j} − ȳ)² and SSW = Σ Σ (y_{ij} − ȳ_{j})².
4. Divide by degrees of freedom: MSB = [[SSB|k − 1]] and MSW = [[SSW|N − k]], then form F = [[MSB|MSW]].
5. Find the right-tail p-value P(F_{k − 1, N − k} ≥ observed F) using statistical software or a calculator's F-distribution function, or compare observed F against a critical value from an F table for df_{1} = k − 1 and df_{2} = N − k; reject H_{0} if p ≤ α (equivalently observed F ≥ F_{crit}).

## Watch Out

Writing H_{a}: 'all group means are different from each other' or claiming a significant F-test tells you which specific pair differs. Rejecting H_{0} provides statistical evidence that at least two population means differ; follow-up post-hoc tests (like Tukey HSD) are statistical procedures to decide which pairs show significant differences.

## Diagrams

![Soil Blend Yields (kg, N = 15)](./assets/diagrams/comparing-multiple-means-with-anova-picture-1.svg)

## Connections

- **Interactive lesson:** [Comparing multiple means with ANOVA on Quarry School](https://quarry.school/courses/statistics/regression-and-anova/comparing-multiple-means-with-anova/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/regression-and-anova/comparing-multiple-means-with-anova.md)
- **Previous in unit:** [Residuals, R² and regression inference](./residuals-r-squared-and-regression-inference.md)
- **Builds on:** [Two-sample and paired t-tests](../../statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests.md) — Generalizing two-group mean comparison to three or more groups while holding overall Type I error at alpha.
- **Builds on:** [Residuals, R² and regression inference](../../statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md) — Partitioning total sum of squares into explained model variation and unexplained error variation.
