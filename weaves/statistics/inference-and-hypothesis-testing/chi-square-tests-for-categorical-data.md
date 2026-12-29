---
id: 89d5c65d-2055-5e45-93a4-93035ab1cede
slug: chi-square-tests-for-categorical-data
title: Chi-square tests for categorical data
summary: When data consists of counts across two or more categories, **chi-square (χ²) tests** compare
  every **observed count** (O) against the **expected count** (E) predicted by the null hypothesis (even
  a single binary...
extractiveSummary: When data consists of counts across two or more categories, **chi-square (χ²) tests**
  compare every **observed count** (O) against the **expected count** (E) predicted by the null hypothesis
  (even a single binary...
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
  - statistics/inference-and-hypothesis-testing/two-sample-and-paired-t-tests
  - statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox
  - statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors
  requires: *id001
  references:
  - college-algebra
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Chi-square tests for categorical data

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Inference and hypothesis testing on [Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When data consists of counts across two or more categories, **chi-square (χ²) tests** compare every **observed count** (O) against the **expected count** (E) predicted by the null hypothesis (even a single binary categorical variable fits goodness-of-fit under the test conditions, with df = 1 when the null probabilities are fully specified). Picture dumping out a 120-piece bag of mixed fruit candies that claims equal shares of four flavors: a few pieces above or below 30 per flavor is normal luck, while 45 of one flavor and 21 of another points to a lopsided mix. One formula powers three tests: **goodness-of-fit** checks one categorical variable against claimed shares, **independence** checks whether two categorical variables are associated in one sample, and **homogeneity** checks whether several independent populations share the same categorical distribution.

## Core Rule

**Chi-square statistic**: χ² = Σ [[(O − E)²|E]], computed from raw counts of independent observations (using the 10% rule of thumb when sampling without replacement from a finite population) and positive expected counts (E > 0); having every expected count E ≥ 5 is a common conservative guideline for using the χ² reference distribution approximation (smaller expected counts may call for an exact test or simulation). **Goodness-of-fit** (k ≥ 2 categories with fully specified positive null probabilities): E_{i} = n · p_{i}, with df = k − 1 (if model parameters must instead be estimated from the sample rather than specified in advance, the degrees of freedom and null distribution change and require a more advanced procedure). **Independence** (1 sample, 2 variables) and **Homogeneity** (multiple independent samples, 1 variable), requiring r ≥ 2 rows and c ≥ 2 columns with positive row and column totals: E = [[row total × column total|grand total]], df = (r − 1)(c − 1).

## Key Steps

1. Identify the design and its null claim H_{0}: 1 sample, 1 variable → **goodness-of-fit** (H_{0}: the population category proportions match the specified distribution); 1 sample, 2 variables → **independence** (H_{0}: the two categorical variables are independent in the population); 2+ independent samples, 1 variable → **homogeneity** (H_{0}: all populations share the same category distribution).
2. Verify that observations can be treated as independent (checking that subjects are sampled independently, using the 10% rule of thumb if sampling without replacement from a finite population, and do not share clusters or interfere with one another; random assignment supports causal comparisons but does not by itself rule out dependence across outcomes), verify you are using RAW COUNTS (never percentages), and compute every expected count E > 0 (checking the common E ≥ 5 approximation guideline in each cell; when expected counts are very small, an exact test or simulation is preferred).
3. Compute [[(O − E)²|E]] for every cell and sum all terms to obtain χ².
4. Compute degrees of freedom: df = k − 1 for goodness-of-fit when all null category probabilities are fully specified in advance, or df = (r − 1)(c − 1) for a two-way table of independence or homogeneity.
5. Compare observed χ² against the right-tail critical value χ²_{α, df} (such as the rounded values in the reference table below), or compute the approximate right-tail p-value P(χ²_{df} ≥ observed χ²). **Decision**: reject H_{0} if observed χ² ≥ χ²_{α, df} (equivalently p-value ≤ α when using the unrounded critical value), and fail to reject H_{0} otherwise; near the boundary, use an unrounded critical value or a sufficiently precise p-value so table rounding does not reverse the decision. If you reject H_{0}, inspect which cells contributed the largest [[(O − E)²|E]] terms.

## Watch Out

Plugging percentages instead of raw counts into χ² = Σ [[(O − E)²|E]], or using the sample size n − 1 for degrees of freedom instead of the category counts: use df = k − 1 for goodness-of-fit with fully specified null probabilities, and use df = (r − 1)(c − 1) for two-way tests of independence or homogeneity.

## Diagrams

![A calculation drawn in stages](./assets/diagrams/chi-square-tests-for-categorical-data-picture-1.svg)

## Connections

- **Interactive lesson:** [Chi-square tests for categorical data on Quarry School](https://quarry.school/courses/statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/inference-and-hypothesis-testing/chi-square-tests-for-categorical-data.md)
- **Previous in unit:** [Two-sample and paired t-tests](./two-sample-and-paired-t-tests.md)
- **Builds on:** [Two-way tables and Simpson's Paradox](../../statistics/exploring-data-and-study-design/two-way-tables-and-simpsons-paradox.md) — Computing expected zero-association counts in a two-way contingency table from marginal totals.
- **Builds on:** [Hypothesis tests, p-values and errors](../../statistics/inference-and-hypothesis-testing/hypothesis-testing-p-values-and-errors.md) — Comparing a right-tail p-value from the test statistic against alpha to decide whether to reject H0.
