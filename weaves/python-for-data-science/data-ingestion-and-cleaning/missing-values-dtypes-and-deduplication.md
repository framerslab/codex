---
id: 92574e8b-b5b8-5682-a409-afffd5d3acee
slug: missing-values-dtypes-and-deduplication
title: Missing values, dtypes, and dedup
summary: Real datasets contain **missing values** (`NaN`, `NaT`, `pd.NA`), disguised sentinels like `-999`,
  `"N/A"`, `"TBD"`, or `"unknown"`, duplicate records, and mis-typed columns.
extractiveSummary: Real datasets contain **missing values** (`NaN`, `NaT`, `pd.NA`), disguised sentinels
  like `-999`, `"N/A"`, `"TBD"`, or `"unknown"`, duplicate records, and mis-typed columns.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - data-ingestion-and-cleaning
tags:
- computing
- data-ingestion-and-cleaning
- distilled-summary
- python-for-data-science
- quarry-school
relationships:
  prerequisites: &id001
  - python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning
  - python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping
  - python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions
  - python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Missing values, dtypes, and dedup

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Data ingestion, cleaning, and reshaping on [Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Real datasets contain **missing values** (`NaN`, `NaT`, `pd.NA`), disguised sentinels like `-999`, `"N/A"`, `"TBD"`, or `"unknown"`, duplicate records, and mis-typed columns. Systematic **data cleaning** replaces sentinel placeholder values with true missing values (`pd.NA` or `np.nan`) first and then measures per-column missingness so the first count includes sentinel-encoded missing values; next it converts numeric columns deliberately with `pd.to_numeric` and nullable `Int64`, removes duplicates on explicit business keys, converts repeated low-cardinality labels to `category`, and chooses dropping or imputation based on why values are missing.

## Core Rule

Convert sentinel values to `pd.NA` / `NaN`, detect nulls with `.isna()`, coerce dirty numeric columns with `pd.to_numeric(..., errors="coerce")` and audit new nulls, use `Int64` and `category` dtypes where appropriate, and deduplicate on explicit `subset` keys after sorting.

## Key Steps

1. Replace domain sentinels (`-999`, `"N/A"`, `"unknown"`, `""`) with `pd.NA` or `np.nan` immediately after loading.
2. Audit nulls per column with `df.isna().sum()` and `df.isna().mean()`, and add an explicit indicator column (`income_missing = df["income"].isna()`) when missingness carries signal.
3. Convert string numbers with `pd.to_numeric(df["age"], errors="coerce").astype("Int64")` and inspect any newly coerced rows.
4. Sort by event timestamp (and a tie-breaker column if timestamps can match) before removing duplicate keys with `df.drop_duplicates(subset=["id"], keep="last")`.
5. Convert repeated low-cardinality label columns (`status`, `region`) to `.astype("category")` to store dictionary-encoded integer codes to store repeated labels as compact categorical codes.

## Watch Out

Filling missing values with `0` or the column mean across an entire table (`df.fillna(0)`) distorts averages, shrinks variance, and conflates missing responses with literal zero measurements. Also never ignore `pd.NA` in boolean conditions (`if pd.NA:` raises `TypeError: boolean value of NA is ambiguous`); call `.fillna(False)` explicitly after boolean comparisons on nullable columns.

## Diagrams

![Illustrative vertical bar chart titled Example: missing values by column with synthetic counts: income 28, age 14, zip 6, plan 2.](./assets/diagrams/missing-values-dtypes-and-deduplication-picture-1.svg)

## Connections

- **Interactive lesson:** [Missing values, dtypes, and dedup on Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md)
- **Previous in unit:** [Load CSV, JSON, Parquet, and SQL](./loading-csv-json-parquet-and-sql.md)
- **Next in unit:** [Vectorized strings and regex cleaning](./vectorized-strings-and-regex-cleaning.md)
- **Builds on:** [Load CSV, JSON, Parquet, and SQL](../../python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql.md) — Converting domain sentinels to NA right after loading ensures missing data is detected consistently.
- **Comes back in:** [Vectorized strings and regex cleaning](../../python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning.md) — The pandas .str accessor propagates NA/NaN missing values safely without raising AttributeError.
- **Comes back in:** [Tidy data, joins, melt, and pivot](../../python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping.md) — Verifying primary-key uniqueness before merging prevents silent duplicate-key row explosions.
- **Comes back in:** [Univariate EDA and distributions](../../python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions.md) — Visualizing univariate distributions surfaces data-cleaning anomalies such as negative ages or ceiling caps.
- **Comes back in:** [Splits, leakage, and pipelines](../../python-for-data-science/modeling-unsupervised-and-ethics/splits-leakage-and-sklearn-pipelines.md) — Wrapping imputation and encoding inside ColumnTransformer handles missing values and categories without leaking test stats.
