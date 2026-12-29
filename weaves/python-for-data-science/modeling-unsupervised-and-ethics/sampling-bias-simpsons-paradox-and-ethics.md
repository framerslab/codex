---
id: 92f47293-2879-53c5-8b25-09c8daf7c462
slug: sampling-bias-simpsons-paradox-and-ethics
title: Sampling bias, paradox, and ethics
summary: '**Responsible data science** audits who is missing from a dataset, checks whether confounding
  variables reverse pooled trends (**Simpson''s paradox**), anchors bar charts at zero, and protects personal
  privacy against...'
extractiveSummary: '**Responsible data science** audits who is missing from a dataset, checks whether
  confounding variables reverse pooled trends (**Simpson''s paradox**), anchors bar charts at zero, and
  protects personal privacy against...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - modeling-unsupervised-and-ethics
tags:
- computing
- distilled-summary
- modeling-unsupervised-and-ethics
- python-for-data-science
- quarry-school
relationships:
  prerequisites: &id001
  - python-for-data-science/modeling-unsupervised-and-ethics/kmeans-clustering-and-pca
  - python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine
  - python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs
  - python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals
  - python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv
  requires: *id001
  references:
  - programming-in-python
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Sampling bias, paradox, and ethics

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Modeling, clustering, and data ethics on [Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Responsible data science** audits who is missing from a dataset, checks whether confounding variables reverse pooled trends (**Simpson's paradox**), anchors bar charts at zero, and protects personal privacy against **re-identification** attacks. Even syntactically correct Python code can mislead when built on biased samples, truncated axes, or weakly anonymized personal records.

## Core Rule

Audit who is absent from the sample (selection/survivorship bias), stratify rates by potential confounders to check for Simpson's paradox, anchor bar charts at zero, and treat combinations of quasi-identifiers (ZIP, birth date, rare traits) as identifying personal data.

## Key Steps

1. Document the data-generating process before modeling: who entered the table, who was excluded or dropped out, and what proxies stand in for unmeasured outcomes.
2. Stratify key rates with `groupby(["confounder", "group"])` alongside pooled totals to test whether subgroup weights drive the headline gap.
3. Keep bar chart baselines at `0` (use line or dot plots with clear axis labels when zooming into narrow fluctuations around a high baseline).
4. Inspect minimum group size on quasi-identifier tuples (`df.groupby(["zip3", "birth_year", "dept"]).size().min()`) as a `k`-anonymity check before releasing microdata, and prefer aggregated tables over row-level exports.
5. Evaluate model error rates across demographic or operational subgroups (`false positive rate`, `false negative rate`) rather than reporting overall accuracy alone.

## Watch Out

Removing direct identifiers (`name`, `email`, `ssn`) and publishing row-level data as 'anonymized' is one of the most frequent real-world data privacy failures: joining 5-digit ZIP code, date of birth, and gender against public records can uniquely pinpoint individuals. Equally deceptive: reporting one pooled conversion rate or accuracy metric without checking subgroup breakdowns hides both Simpson's paradox and disparate subgroup error rates.

## Diagrams

![Illustrative grouped bar chart titled Example: Simpson's paradox (%) with synthetic rates: Routine has Group A 80 and Group B 90; Complex has Group A 30 and Group B 40; All has Group A 71.7 and Group B 48.3.](./assets/diagrams/sampling-bias-simpsons-paradox-and-ethics-picture-1.svg)

## Connections

- **Interactive lesson:** [Sampling bias, paradox, and ethics on Quarry School](https://quarry.school/courses/python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics.md)
- **Previous in unit:** [k-means clustering, scaling, and PCA](./kmeans-clustering-and-pca.md)
- **Builds on:** [GroupBy split-apply-combine](../../python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine.md) — Stratifying metrics by confounders with groupby reveals when subgroup mix drives a pooled headline difference.
- **Builds on:** [Pivot tables and cross-tabulations](../../python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs.md) — Two-way subgroup rate tables expose Simpson's paradox reversals hidden in aggregated totals.
- **Builds on:** [Monte Carlo and bootstrap intervals](../../python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals.md) — Auditing selection and survivorship bias checks whether the sample actually represents the target population.
- **Builds on:** [OLS, k-NN, logistic regression, CV](../../python-for-data-science/modeling-unsupervised-and-ethics/regression-classification-and-cv.md) — Auditing false positive and false negative rates across subgroups guards against disparate model harm.
