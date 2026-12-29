---
id: b88a1e8c-3c6d-57d5-82fb-a924650f820c
slug: univariate-eda-and-distributions
title: Univariate EDA and distributions
summary: '**Univariate exploratory data analysis (EDA)** examines one column at a time using both summary
  numbers and distribution plots to inspect center, spread, skew, multimodality, and outliers.'
extractiveSummary: '**Univariate exploratory data analysis (EDA)** examines one column at a time using
  both summary numbers and distribution plots to inspect center, spread, skew, multimodality, and outliers.'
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
  - python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing
  - python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting
  - python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Univariate EDA and distributions

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → EDA, visualization, and resampling on [Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Univariate exploratory data analysis (EDA)** examines one column at a time using both summary numbers and distribution plots to inspect center, spread, skew, multimodality, and outliers. Unlike Matplotlib's stateful `pyplot` interface (`plt.plot(...)`), which draws onto an implicit current axes, the object-oriented `fig, ax = plt.subplots()` interface passes an explicit `Axes` object so plotting calls, labels, titles, and Seaborn layers target a specific subplot in a multi-panel figure. Pairing `fig, ax = plt.subplots()` with Seaborn's `histplot`, `kdeplot`, `boxplot`, and `violinplot` displays distributional shape that a single mean and standard deviation compress.

## Core Rule

Use `fig, ax = plt.subplots()` for explicit Matplotlib figures, inspect both mean/std and median/IQR for numeric variables, compare multiple histogram bin widths, and pair box plots with histograms or violin plots to inspect distribution shape across values (noting that binning or smoothing can still mask narrow peaks).

## Key Steps

1. Compute numeric summaries first with `s.describe()` and compare `s.mean()` against `s.median()` to check for skew.
2. Create figures via the explicit object-oriented interface (`fig, ax = plt.subplots()`) and pass `ax=ax` into Seaborn plotting functions.
3. Inspect shape with `sns.histplot(data=df, x="latency_ms", bins=30, kde=True, ax=ax)` (example bin count) and compare several bin widths and starting edges to check how sensitive apparent peaks are to binning.
4. Compare distributions across categories using `sns.boxplot` or `sns.violinplot`, adding axis units and clear titles (`ax.set(title=..., xlabel=..., ylabel=...)`).

## Watch Out

Relying on a box plot alone can hide a bimodal distribution completely: two very different distributions can share the exact same median, quartiles, and whiskers. For example, a uniform distribution on `[20, 80]` and a symmetric bimodal distribution with 5% at `20`, 45% at `35`, 45% at `65`, and 5% at `80` both have `Q1 = 35`, `median = 50`, `Q3 = 65`, and whiskers at `20` and `80`, even though the bimodal distribution has no observations between `35` and `65`. Inspect a histogram or violin plot alongside summary quartiles, and set `clip` on KDE plots so smoothed density tails do not extend into impossible negative counts or prices.

## Diagrams

![Illustrative vertical bar histogram titled Example: API latency distribution with synthetic counts: 0-50 has 18, 50-100 has 34, 100-150 has 22, 150-200 has 11, 200-250 has 6, 250+ has 9.](./assets/diagrams/univariate-eda-and-distributions-picture-1.svg)

## Connections

- **Interactive lesson:** [Univariate EDA and distributions on Quarry School](https://quarry.school/courses/python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions.md)
- **Next in unit:** [Bivariate plots, log scales, jitter](./bivariate-plots-scales-and-overplotting.md)
- **Builds on:** [Series, DataFrames, loc, and iloc](../../python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md) — Numeric summary tables via df.describe pair with distribution plots to inspect each column.
- **Builds on:** [Missing values, dtypes, and dedup](../../python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md) — Visualizing univariate distributions surfaces data-cleaning anomalies such as negative ages or ceiling caps.
- **Comes back in:** [Bivariate plots, log scales, jitter](../../python-for-data-science/eda-visualization-and-inference/bivariate-plots-scales-and-overplotting.md) — Bivariate scatter and residual plots extend univariate visual checks before summarizing with a single statistic.
- **Comes back in:** [Monte Carlo and bootstrap intervals](../../python-for-data-science/eda-visualization-and-inference/monte-carlo-and-bootstrap-intervals.md) — Bootstrap resampling visualizes the empirical distribution of medians and quantiles to form intervals.
