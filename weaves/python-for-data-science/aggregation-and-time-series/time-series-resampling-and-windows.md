---
id: 6f5e45d8-d8ee-5d88-baad-b662cf1916fd
slug: time-series-resampling-and-windows
title: Time series, resampling, and rolling
summary: '**Time-series analysis** in pandas parses timestamps into native `datetime64` types, handles
  time zones explicitly (`tz_localize` and `tz_convert`), and indexes observations on a sorted `DatetimeIndex`.'
extractiveSummary: '**Time-series analysis** in pandas parses timestamps into native `datetime64` types,
  handles time zones explicitly (`tz_localize` and `tz_convert`), and indexes observations on a sorted
  `DatetimeIndex`.'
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
  - python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs
  - python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql
  - python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Time series, resampling, and rolling

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Aggregation, pivots, and time series on [Quarry School](https://quarry.school/courses/python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Time-series analysis** in pandas parses timestamps into native `datetime64` types, handles time zones explicitly (`tz_localize` and `tz_convert`), and indexes observations on a sorted `DatetimeIndex`. Once indexed by time, partial-string slicing, calendar **resampling** (`resample`), **rolling/expanding windows**, and **lag shifts** (`shift`, `diff`, `pct_change`) express calendar grouping, moving windows, and lagged alignment directly on the index.

## Core Rule

Parse timestamps to `datetime64` (preferring UTC internally), sort the `DatetimeIndex` in ascending order before slicing or applying trailing `rolling` windows or `shift(1)` (descending order causes them to read later timestamps), and use `tz_localize` on naive stamps and `tz_convert` on aware stamps.

## Key Steps

1. Parse offset-bearing dates with `pd.to_datetime(df["ts"], utc=True)` (or parse naive local timestamps without `utc=True` and attach their local zone via `tz_localize(...)`), then set `ts` as the index and sort ascending with `df.sort_index()`.
2. Convert timezone-aware timestamps between zones with `tz_convert("America/New_York")` or `tz_convert("UTC")`.
3. Downsample to regular calendar periods with `ts.resample("W").sum()` or `ts.resample("ME").mean()`.
4. Compute trailing rolling averages with `ts.rolling(3).mean()` (3 rows) or `ts.rolling("7D").mean()` (7 calendar days) and cumulative averages with `ts.expanding().mean()`.
5. Compute lag features and step changes with `ts.shift(1)` (prior row), `ts.diff()`, and `ts.pct_change()`.

## Watch Out

Two common time-series bugs corrupt forecasts silently: first, passing `center=True` to `rolling(7, center=True)` or using negative `shift(-1)` pulls future observations into today's feature (temporal look-ahead leakage); second, calling `rolling(7)` on an irregular series with missing weekends averages 7 rows spanning 9+ calendar days instead of 7 days. Use `rolling("7D")` on an ascending sorted `DatetimeIndex` for calendar-length windows and keep `center=False` for predictive features.

## Diagrams

![Illustrative two-line chart titled Example: daily readings vs 3-day mean over synthetic Days 1 to 7: Daily is 14, 22, 18, 30, 26, 34, 28; 3d mean is 18, 23.33, 24.67, 30, 29.33 from Day 3 to Day 7.](./assets/diagrams/time-series-resampling-and-windows-picture-1.svg)

## Connections

- **Interactive lesson:** [Time series, resampling, and rolling on Quarry School](https://quarry.school/courses/python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows.md)
- **Previous in unit:** [Pivot tables and cross-tabulations](./pivot-tables-and-crosstabs.md)
- **Builds on:** [Load CSV, JSON, Parquet, and SQL](../../python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql.md) — Parsing timestamp strings explicitly with pd.to_datetime builds native UTC datetime64 columns.
- **Builds on:** [GroupBy split-apply-combine](../../python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine.md) — Resampling acts as a time-aware groupby over fixed calendar frequency buckets.
- **Comes back in:** [Splits, leakage, and pipelines](../../python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines.md) — Time-ordered datasets must be split chronologically instead of shuffled to avoid temporal look-ahead leakage.
