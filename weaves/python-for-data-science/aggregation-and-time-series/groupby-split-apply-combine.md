---
id: 4b83818a-eea7-5cf6-b379-f02c08656876
slug: groupby-split-apply-combine
title: GroupBy split-apply-combine
summary: 'The pandas `groupby` operation follows the **split-apply-combine** pattern: split rows into
  buckets sharing a key, apply a summary or vectorized calculation to each bucket, and combine the results
  back into a...'
extractiveSummary: 'The pandas `groupby` operation follows the **split-apply-combine** pattern: split
  rows into buckets sharing a key, apply a summary or vectorized calculation to each bucket, and combine
  the results back into a...'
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
  - python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs
  - python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows
  - python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# GroupBy split-apply-combine

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Aggregation, pivots, and time series on [Quarry School](https://quarry.school/courses/python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The pandas `groupby` operation follows the **split-apply-combine** pattern: split rows into buckets sharing a key, apply a summary or vectorized calculation to each bucket, and combine the results back into a `DataFrame` or `Series`. Choosing between `.agg` (one summary row per group) and `.transform` (same row count as input) determines whether the output is a collapsed summary table or a row-aligned column.

## Core Rule

Use named aggregation in `.groupby(...).agg(name=(col, func))` for summary tables, use `.transform(...)` to broadcast group stats back to every row, and pass `dropna=False` whenever missing group keys must stay visible.

## Key Steps

1. Group rows with `df.groupby("region", dropna=False, observed=True)` so missing group keys are visible and categorical groups show only observed levels.
2. Use named aggregation `agg(n_rows=("amount", "size"), non_null=("amount", "count"), total=("amount", "sum"))` to produce single-level column names.
3. Broadcast group totals or means back onto individual rows using `.transform("sum")` or `.transform("mean")` inside `.assign()`.
4. Filter entire groups by an aggregate condition using `.groupby("region").filter(lambda g: len(g) >= 5)`.
5. Call `.reset_index()` (or pass `as_index=False`) when downstream plotting or merges expect the group keys as regular columns.

## Watch Out

Two silent groupby traps distort reports constantly: first, `groupby` defaults to `dropna=True`, silently dropping every row whose grouping key is `NaN`; second, `"count"` skips null cells whereas `"size"` counts all rows in the group. Check missing keys with `dropna=False` and pick `size` vs `count` deliberately whenever calculating rates.

## Diagrams

![Flowchart from Input rows to Split by key, splitting to agg ending at Summary table and transform ending at Aligned column.](./assets/diagrams/groupby-split-apply-combine-picture-1.svg)

## Connections

- **Interactive lesson:** [GroupBy split-apply-combine on Quarry School](https://quarry.school/courses/python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine.md)
- **Next in unit:** [Pivot tables and cross-tabulations](./pivot-tables-and-crosstabs.md)
- **Builds on:** [Tidy data, joins, melt, and pivot](../../python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping.md) — groupby.transform returns an index-aligned column directly, avoiding a manual merge back onto the table.
- **Comes back in:** [Pivot tables and cross-tabulations](../../python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs.md) — pd.pivot_table computes a multi-key groupby aggregation and unstacks one key into column headers.
- **Comes back in:** [Time series, resampling, and rolling](../../python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows.md) — Resampling acts as a time-aware groupby over fixed calendar frequency buckets.
- **Comes back in:** [Sampling bias, paradox, and ethics](../../python-for-data-science/modeling-unsupervised-and-ethics/sampling-bias-simpsons-paradox-and-ethics.md) — Stratifying metrics by confounders with groupby reveals when subgroup mix drives a pooled headline difference.
