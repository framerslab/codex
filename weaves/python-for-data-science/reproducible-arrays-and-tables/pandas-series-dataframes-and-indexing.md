---
id: d8892893-2149-5756-8c20-7356bb536585
slug: pandas-series-dataframes-and-indexing
title: Series, DataFrames, loc, and iloc
summary: A **pandas `Series`** is a one-dimensional typed array paired with an explicit **index** of row
  labels, and a **`DataFrame`** is a two-dimensional table of aligned columns that can hold mixed types
  such as numbers...
extractiveSummary: A **pandas `Series`** is a one-dimensional typed array paired with an explicit **index**
  of row labels, and a **`DataFrame`** is a two-dimensional table of aligned columns that can hold mixed
  types such as numbers...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - python-for-data-science
  - reproducible-arrays-and-tables
tags:
- computing
- distilled-summary
- python-for-data-science
- quarry-school
- reproducible-arrays-and-tables
relationships:
  prerequisites: &id001
  - python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views
  - python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql
  - python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning
  - python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Series, DataFrames, loc, and iloc

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Reproducible workflows, NumPy, and pandas on [Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **pandas `Series`** is a one-dimensional typed array paired with an explicit **index** of row labels, and a **`DataFrame`** is a two-dimensional table of aligned columns that can hold mixed types such as numbers, strings, and dates. Explicit indexing with `.loc` (by label) and `.iloc` (by integer position) specifies whether selection uses index labels or positional offsets.

## Core Rule

Use `.loc[rows, cols]` for label selection (inclusive slices), `.iloc[rows, cols]` for 0-based integer position (exclusive slices), `.loc[mask, col] = val` or `.assign()` for updates, and vectorized column operations instead of `iterrows()` or `apply(axis=1)`.

## Key Steps

1. Inspect every newly built DataFrame with `df.info()`, `df.shape`, and `df.head()` to confirm column dtypes and index type.
2. Add derived columns with `df = df.assign(total=lambda d: d["qty"] * d["price"])` so the new DataFrame returned by `.assign` is saved back to `df`.
3. Filter rows with boolean conditions (`mask = (df["qty"] >= 2) & (df["total"] >= 30)`) and pass `mask` into `df.loc[mask, ["qty", "total"]]`.
4. Update filtered cells in one indexing operation (`df.loc[mask, "discount"] = 5`) instead of chained brackets (`df[mask]["discount"] = 5`).
5. Use `np.where` or `np.select` for conditional columns rather than writing a Python `for` loop with `iterrows()`.

## Watch Out

Chained assignment (`df[df["price"] > 20]["flag"] = True`) triggers `SettingWithCopyWarning` in pandas 2.x and silently fails to modify `df` under pandas Copy-on-Write (`ChainedAssignmentError` / no-op in pandas 3.0). Always combine row and column selection inside a single `.loc[row_mask, "col"] = value` call, and avoid `df.iterrows()` for numeric updates.

## Diagrams

![Table with columns Indexer, Selects by, and Slice stop: loc selects by Row/col label with Inclusive stop; iloc selects by 0-based int with Exclusive stop; df\[mask\] selects by Bool Series with Slice stop Not applicable.](./assets/diagrams/pandas-series-dataframes-and-indexing-picture-1.svg)

## Connections

- **Interactive lesson:** [Series, DataFrames, loc, and iloc on Quarry School](https://quarry.school/courses/python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md)
- **Previous in unit:** [Vectorization, broadcasting, and dot](./vectorization-broadcasting-and-linalg.md)
- **Builds on:** [NumPy arrays, dtypes, and views](../../python-for-data-science/reproducible-arrays-and-tables/numpy-ndarrays-dtypes-and-views.md) — pandas columns sit atop contiguous NumPy/Arrow array buffers with explicit copy vs view semantics.
- **Builds on:** [Vectorization, broadcasting, and dot](../../python-for-data-science/reproducible-arrays-and-tables/vectorization-broadcasting-and-linalg.md) — Replacing row-wise Python iteration with vectorized column math and np.where keeps DataFrame transforms fast.
- **Comes back in:** [Load CSV, JSON, Parquet, and SQL](../../python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql.md) — Ingestion readers construct typed pandas DataFrames ready for label indexing and vectorized transforms.
- **Comes back in:** [Vectorized strings and regex cleaning](../../python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning.md) — Passing na=False to .str.contains produces a clean boolean mask suitable for DataFrame .loc filtering.
- **Comes back in:** [Univariate EDA and distributions](../../python-for-data-science/eda-visualization-and-inference/univariate-eda-and-distributions.md) — Numeric summary tables via df.describe pair with distribution plots to inspect each column.
