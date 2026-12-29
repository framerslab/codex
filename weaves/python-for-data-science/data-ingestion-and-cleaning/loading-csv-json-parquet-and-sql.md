---
id: 122c18cc-c918-5a30-a234-aaff251fa578
slug: loading-csv-json-parquet-and-sql
title: Load CSV, JSON, Parquet, and SQL
summary: '**Data ingestion** loads persistent files or remote query results into in-memory pandas `DataFrame`
  tables while preserving schemas, encodings, and leading zeros.'
extractiveSummary: '**Data ingestion** loads persistent files or remote query results into in-memory pandas
  `DataFrame` tables while preserving schemas, encodings, and leading zeros.'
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
  - python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication
  - python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping
  - python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Load CSV, JSON, Parquet, and SQL

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Data ingestion, cleaning, and reshaping on [Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

**Data ingestion** loads persistent files or remote query results into in-memory pandas `DataFrame` tables while preserving schemas, encodings, and leading zeros. Match the reader to the source's schema model: text readers (`read_csv` and `read_json`) take explicit column `dtype` mappings at load time rather than relying on type inference, `read_parquet` reads the typed schema already stored inside the file and selects needed columns via `columns=[...]`, and `read_sql_query` pulls typed query results from a database engine.

## Core Rule

Use `dtype` and `parse_dates` with `pd.read_csv`, use `dtype` and `convert_dates` with `pd.read_json`, flatten nested API JSON with `pd.json_normalize`, pass `params` to `pd.read_sql_query`, and store cleaned intermediate tables in Parquet.

## Key Steps

1. Pass explicit `dtype` for identifier columns (such as ZIP codes, SKUs, or account IDs) and `parse_dates` in `pd.read_csv` (or `convert_dates` in `pd.read_json`).
2. Flatten nested dictionary records returned by web APIs with `pd.json_normalize(payload, sep="_")`.
3. Query relational tables with `pd.read_sql_query(sql, conn, params=...)`, using placeholders instead of string formatting so parameter values are bound separately from SQL syntax.
4. Persist cleaned tables with `df.to_parquet(path, index=False)` and read back only required columns via `pd.read_parquet(path, columns=[...])`.
5. For multi-gigabyte CSVs that exceed available RAM, pass a chunk size such as `chunksize=100_000` (example setting) to `pd.read_csv` and aggregate chunk by chunk.

## Watch Out

Omitting `dtype` when loading a CSV strips leading zeros from ZIP codes (`02138` becomes integer `2138`) and turns a numeric column containing a stray text value like `'TBD'` into an `object` column (and can raise `DtypeWarning` on chunked reads). Likewise, interpolating user variables into SQL with f-strings (`f"WHERE city = '{city}'"`) lets values alter SQL syntax or break on embedded apostrophes; pass `params` to `read_sql_query` instead.

## Diagrams

![Flowchart with three separate paths into Typed DataFrame: CSV / JSON via Explicit dtypes, Parquet via Stored schema + columns, and SQLite / SQL via SQL query filters and pandas dtype inference.](./assets/diagrams/loading-csv-json-parquet-and-sql-picture-1.svg)

## Connections

- **Interactive lesson:** [Load CSV, JSON, Parquet, and SQL on Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/loading-csv-json-parquet-and-sql.md)
- **Next in unit:** [Missing values, dtypes, and dedup](./missing-values-dtypes-and-deduplication.md)
- **Builds on:** [Series, DataFrames, loc, and iloc](../../python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md) — Ingestion readers construct typed pandas DataFrames ready for label indexing and vectorized transforms.
- **Comes back in:** [Missing values, dtypes, and dedup](../../python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md) — Converting domain sentinels to NA right after loading ensures missing data is detected consistently.
- **Comes back in:** [Tidy data, joins, melt, and pivot](../../python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping.md) — Relational tables loaded from CSV, Parquet, or SQL combine on shared keys through pd.merge.
- **Comes back in:** [Time series, resampling, and rolling](../../python-for-data-science/aggregation-and-time-series/time-series-resampling-and-windows.md) — Parsing timestamp strings explicitly with pd.to_datetime builds native UTC datetime64 columns.
