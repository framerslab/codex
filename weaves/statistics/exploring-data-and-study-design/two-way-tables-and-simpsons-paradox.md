---
id: 05d73f53-dd90-57d3-b906-2b5d3f6a607d
slug: two-way-tables-and-simpsons-paradox
title: Two-way tables and Simpson's Paradox
summary: A **two-way contingency table** sorts observations by two categorical (group-label) variables,
  one down the rows and one across the columns.
extractiveSummary: A **two-way contingency table** sorts observations by two categorical (group-label)
  variables, one down the rows and one across the columns.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - exploring-data-and-study-design
tags:
- distilled-summary
- exploring-data-and-study-design
- mathematics
- quarry-school
- statistics
relationships:
  prerequisites: &id001
  - statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design
  - statistics/probability-and-random-variables/probability-rules-and-independence
  - statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem
  - statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data
  - machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Two-way tables and Simpson's Paradox

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Exploring data and study design on [Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **two-way contingency table** sorts observations by two categorical (group-label) variables, one down the rows and one across the columns. The same table answers three different questions depending on which denominator you pick: dividing a row or column total by the grand total gives a **marginal distribution** (overall shares), dividing a single cell by the grand total gives a **joint distribution** (both traits together), and dividing a cell by its own row or column total gives a **conditional distribution** (shares within one subgroup). Think of two bike repair shops: Shop B can post a higher same-day rate than Shop A on standard bikes and also on electric bikes, yet post a lower combined rate if Shop B handled mostly slower electric jobs. That reversal is **Simpson's Paradox**.

## Core Rule

In a two-way table with grand total N > 0: marginal rate = [[row or column total|N]]; conditional rate given a row = [[cell count|row total]] whenever that row total is positive (and similarly for a positive column total; a zero-total conditioning group has no defined conditional rate). Two categorical variables are **associated** when the conditional distributions differ across groups. Always check whether a confounding variable reverses an aggregated rate (**Simpson's Paradox**).

## Key Steps

1. Compute every row total, every column total, and the grand total N along the margins of the table.
2. Identify which subgroup is the given condition (the group you are restricting to, often signaled by 'among', 'given', or 'of those who...'); that subgroup's row or column total becomes your denominator.
3. Divide each cell inside that row (or column) by its row (or column) total to form the conditional distribution.
4. Compare matching conditional percentages across groups: equal conditional distributions indicate no association, while differing ones indicate association.
5. When comparing overall rates across groups, split the table by plausible confounding variables to check for Simpson's Paradox.

## Watch Out

Reversing the condition in a conditional proportion: 'percent of Adults who prefer E-books' divides by the Adult total ([[45|120]] = 37.5%), NOT by the E-book total ([[45|80]] = 56.25%) and NOT by the grand total ([[45|200]] = 22.5%).

## Diagrams

![Two-way table of 200 library patrons cross-classified by age group and reading format.](./assets/diagrams/two-way-tables-and-simpsons-paradox-picture-1.svg)

## Connections

- **Interactive lesson:** [Two-way tables and Simpson's Paradox on Quarry School](https://quarry.school/courses/statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md)
- **Previous in unit:** [Mean, median, IQR and standard deviation](./mean-median-iqr-and-standard-deviation.md)
- **Next in unit:** [Sampling bias and experimental design](./sampling-bias-and-experimental-design.md)
- **Builds on:** [Mean, median, IQR and standard deviation](../../statistics/exploring-data-and-study-design/mean-median-iqr-and-standard-deviation.md) — Seeing how larger subgroup counts weight a combined rate toward the bigger group in Simpson's Paradox.
- **Comes back in:** [Sampling bias and experimental design](../../statistics/exploring-data-and-study-design/sampling-bias-and-experimental-design.md) — Recognizing how confounding variables distort observational comparisons unless balanced by random assignment.
- **Comes back in:** [Probability rules and independence](../../statistics/probability-and-random-variables/probability-rules-and-independence.md) — Reading joint and marginal probabilities from a 2x2 table of disjoint event regions.
- **Comes back in:** [Conditional probability and Bayes](../../statistics/probability-and-random-variables/conditional-probability-and-bayes-theorem.md) — Restricting the denominator to a single row or column to compute a conditional probability.
- **Comes back in:** [Chi-square tests for categorical data](../../statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data.md) — Computing expected zero-association counts in a two-way contingency table from marginal totals.
- **Comes back in:** [Error analysis, drift, and SHAP](../../machine-learning/neural-networks-and-responsible-ml/error-analysis-fairness-and-drift.md) — Subgroup slice breakdowns reveal disparities and base-rate differences that aggregate scores conceal.
