---
id: 8718bb93-cab0-5103-a768-baa3f4a9f8ff
slug: tidy-data-joins-and-reshaping
title: Tidy data, joins, melt, and pivot
summary: '**Tidy data** organizes every variable in its own column, every observation in its own row,
  and every cell as one atomic value.'
extractiveSummary: '**Tidy data** organizes every variable in its own column, every observation in its
  own row, and every cell as one atomic value.'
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
  - python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning
  - python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication
  - python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine
  - python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Tidy data, joins, melt, and pivot

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Data ingestion, cleaning, and reshaping on [Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Tidy data** organizes every variable in its own column, every observation in its own row, and every cell as one atomic value. In pandas, `pd.merge` combines related tables on shared keys with explicit cardinality checks (`validate`), `pd.concat` stacks aligned tables, and `melt`, `pivot`, `stack`, and `unstack` convert between wide reporting grids and long tidy tables.

## Core Rule

Pass an explicit `how` to `pd.merge` and use `validate` (`one_to_one`, `many_to_one`, or `one_to_many`) whenever at least one side must have unique keys (for an intentional many-to-many join, check expected row multiplication separately), audit unmatched rows with `indicator=True`, and use `melt` to move values out of column headers into tidy long form and `pivot` to widen unique keys.

## Key Steps

1. Check key uniqueness on the expected unique side (`customers["cust_id"].is_unique`) before merging, and pass `validate="many_to_one"` when the left table has repeated keys (use `"one_to_one"` only when keys are unique on both sides).
2. Pass `indicator=True` during exploratory merges and inspect `merged["_merge"].value_counts()` to catch orphaned keys.
3. Use `pd.concat([jan_df, feb_df], ignore_index=True)` when stacking identically structured tables vertically.
4. Unpivot wide columns into tidy rows with `df.melt(id_vars=[...], var_name=..., value_name=...)`.
5. Reshape unique long rows back to wide columns with `df.pivot(...)`, and use `stack()` / `unstack()` to move levels between a row `MultiIndex` and columns (or `reset_index()` to turn row index levels back into regular columns).

## Watch Out

Merging two tables that both accidentally contain duplicate keys triggers a silent Cartesian explosion: if `cust_id=1` appears twice in `customers` and three times in `orders`, `pd.merge` outputs `2 * 3 = 6` rows and doubles total sales without warning. Passing `validate="many_to_one"` turns that silent inflation into an immediate `MergeError`. Also remember `pd.concat` keeps duplicate original row indexes unless you pass `ignore_index=True`.

## Diagrams

![ER diagram with CUSTOMERS (int cust_id, str region) linked one-to-many by places to ORDERS (int order_id, int cust_id, int amount).](./assets/diagrams/tidy-data-joins-and-reshaping-picture-1.svg)

## Connections

- **Interactive lesson:** [Tidy data, joins, melt, and pivot on Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping.md)
- **Previous in unit:** [Vectorized strings and regex cleaning](./vectorized-strings-and-regex-cleaning.md)
- **Builds on:** [Missing values, dtypes, and dedup](../../python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md) — Verifying primary-key uniqueness before merging prevents silent duplicate-key row explosions.
- **Builds on:** [Load CSV, JSON, Parquet, and SQL](../../python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql.md) — Relational tables loaded from CSV, Parquet, or SQL combine on shared keys through pd.merge.
- **Comes back in:** [GroupBy split-apply-combine](../../python-for-data-science/aggregation-and-time-series/groupby-split-apply-combine.md) — groupby.transform returns an index-aligned column directly, avoiding a manual merge back onto the table.
- **Comes back in:** [Pivot tables and cross-tabulations](../../python-for-data-science/aggregation-and-time-series/pivot-tables-and-crosstabs.md) — Pivot tables and cross-tabulations reshape tidy long tables into readable two-way summary matrices.
