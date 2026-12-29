---
id: 34199926-9094-5074-ad44-e373f744322a
slug: vectorized-strings-and-regex-cleaning
title: Vectorized strings and regex cleaning
summary: The pandas `.str` accessor applies **vectorized string and regular expression (regex)** operations
  across an entire text column while propagating missing values as missing instead of raising an `AttributeError`
  on...
extractiveSummary: The pandas `.str` accessor applies **vectorized string and regular expression (regex)**
  operations across an entire text column while propagating missing values as missing instead of raising
  an `AttributeError` on...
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
  - python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication
  - python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - python-for-data-science/data-ingestion-and-cleaning/tidy-data-joins-and-reshaping
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Vectorized strings and regex cleaning

> **Distilled Summary** — Part of [Python for Data Science](https://quarry.school/courses/python-for-data-science/) → Data ingestion, cleaning, and reshaping on [Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The pandas `.str` accessor applies **vectorized string and regular expression (regex)** operations across an entire text column while propagating missing values as missing instead of raising an `AttributeError` on `NaN` or `pd.NA`. Chaining `.str.strip()`, `.str.upper()` or `.str.lower()`, `.str.replace()`, and `.str.extract()` standardizes inconsistent free-text labels, currency fields, and codes across every row.

## Core Rule

Use `.str` methods on `string` columns, write regex patterns with raw strings `r"..."`, pass `regex=False` for literal characters like `$` or `.`, pass `na=False` in `.str.contains()` masks, and use named capturing groups in `.str.extract()`.

## Key Steps

1. Cast messy text columns to `astype("string")` so missing entries stay `pd.NA` instead of mixed Python floats and strings.
2. Normalize whitespace and case before grouping or joining: `s.str.strip().str.lower().str.replace(r"\s+", " ", regex=True)` (or `.str.upper()` when matching uppercase codes).
3. When extracting uppercase codes, normalize with `.str.upper()` first, then pull structured tokens into columns using named capture groups before stripping delimiter symbols: `s.str.extract(r"(?P<code>[A-Z]+)-(?P<num>\d+)")`.
4. Strip literal punctuation from extracted numeric strings with `regex=False` (for example, `s.str.replace(",", "", regex=False)` or `s.str.replace("$", "", regex=False)`).
5. When filtering rows with `.str.contains(pat, na=False)`, inspect unmatched rows (`~mask`) to catch unexpected formats.

## Watch Out

Calling `df[df["note"].str.contains("urgent")]` on an `object`-dtype text column containing `NaN` raises `ValueError: Cannot mask with non-boolean array containing NA / NaN values` (nullable `string` columns return a nullable `boolean` mask whose `<NA>` entries pandas treats as `False`, so passing `na=False` gives explicit, uniform behavior across both dtypes). Remember also that `.str.contains()` defaults to `regex=True`, so searching for a literal `.` or `+` without `regex=False` matches unintended text.

## Diagrams

![Four sequential tiles: Raw text is ' sku-042 ', str.strip/upper produces 'SKU-042', str.extract produces '042', and astype Int64 produces '42'.](./assets/diagrams/vectorized-strings-and-regex-cleaning-picture-1.svg)

## Connections

- **Interactive lesson:** [Vectorized strings and regex cleaning on Quarry School](https://quarry.school/courses/python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/python-for-data-science/data-ingestion-and-cleaning/vectorized-strings-and-regex-cleaning.md)
- **Previous in unit:** [Missing values, dtypes, and dedup](./missing-values-dtypes-and-deduplication.md)
- **Next in unit:** [Tidy data, joins, melt, and pivot](./tidy-data-joins-and-reshaping.md)
- **Builds on:** [Missing values, dtypes, and dedup](../../python-for-data-science/data-ingestion-and-cleaning/missing-values-dtypes-and-deduplication.md) — The pandas .str accessor propagates NA/NaN missing values safely without raising AttributeError.
- **Builds on:** [Series, DataFrames, loc, and iloc](../../python-for-data-science/reproducible-arrays-and-tables/pandas-series-dataframes-and-indexing.md) — Passing na=False to .str.contains produces a clean boolean mask suitable for DataFrame .loc filtering.
