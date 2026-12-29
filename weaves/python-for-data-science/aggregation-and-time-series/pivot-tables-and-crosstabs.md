---
id: 08d97239-772b-504f-a4be-6f775f7be114
slug: pivot-tables-and-crosstabs
title: Pivot tables and cross-tabulations
summary: A **pivot table** (`pd.pivot_table`) summarizes a numeric column across two categorical axes
  (rows and columns) in one call, while a **cross-tabulation** (`pd.crosstab`) builds frequency and proportion
  tables between...
extractiveSummary: A **pivot table** (`pd.pivot_table`) summarizes a numeric column across two categorical
  axes (rows and columns) in one call, while a **cross-tabulation** (`pd.crosstab`) builds frequency and
  proportion tables between...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - aggregation-and-time-series
tags:
- aggregation-and-time-series
- computing
- distilled-summary
- python-for-data-science
- quarry-school
relationships:
  prerequisites: &id001
  - python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine
  - python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows
  - python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Pivot tables and cross-tabulations

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Aggregation, pivots, and time series on [Quarry School](https://quarry.school/courses/python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **pivot table** (`pd.pivot_table`) summarizes a numeric column across two categorical axes (rows and columns) in one call, while a **cross-tabulation** (`pd.crosstab`) builds frequency and proportion tables between two or more categorical variables. Both tools condense tidy long tables into two-way contingency grids with optional row and column totals (`margins=True`).

## Core Rule

State `aggfunc` explicitly in `pd.pivot_table`, use `fill_value=0` only when missing cells truly mean zero counts or sums (never for means), and choose `normalize="index"` or `"columns"` in `pd.crosstab` to match the conditioning variable.

## Key Steps

1. Build two-way numeric summaries with `pd.pivot_table(df, values=..., index=..., columns=..., aggfunc="sum", margins=True)`.
2. Keep `fill_value=None` (leaving `NaN`) when aggregating means or medians so unobserved cells are not mistaken for literal zeros.
3. Build categorical frequency grids with `pd.crosstab(df["row_cat"], df["col_cat"], margins=True)`.
4. Compute conditional proportions across each row (`P(col | row)`) with `normalize="index"`, or across each column (`P(row | col)`) with `normalize="columns"`.

## Watch Out

Passing `fill_value=0` to `pd.pivot_table(..., aggfunc="mean")` replaces unobserved combinations (cells with zero samples) with a synthetic average of `0`, such as turning an unmeasured room temperature into `0` degrees. Reserve `fill_value=0` for additive counts and sums, and keep `NaN` for means, medians, and rates. Also check `normalize="index"` versus `normalize="columns"` so `P(converted | channel)` is not confused with `P(channel | converted)`.

## Diagrams

![Illustrative grouped vertical bar chart titled Example: revenue by region and plan with synthetic values: North has Basic 12 and Pro 24; West has Basic 18 and Pro 31.](./assets/diagrams/pivot-tables-and-crosstabs-picture-1.svg)

## Connections

- **Interactive lesson:** [Pivot tables and cross-tabulations on Quarry School](https://quarry.school/courses/python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs.md)
- **Previous in unit:** [GroupBy split-apply-combine](./groupby-split-apply-combine.md)
- **Next in unit:** [Time series, resampling, and rolling](./time-series-resampling-and-windows.md)
- **Builds on:** [GroupBy split-apply-combine](../../python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine.md) — pd.pivot_table computes a multi-key groupby aggregation and unstacks one key into column headers.
- **Builds on:** [Tidy data, joins, melt, and pivot](../../python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping.md) — Pivot tables and cross-tabulations reshape tidy long tables into readable two-way summary matrices.
- **Comes back in:** [Sampling bias, paradox, and ethics](../../python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics.md) — Two-way subgroup rate tables expose Simpson's paradox reversals hidden in aggregated totals.
