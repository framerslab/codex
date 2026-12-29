---
id: ee5a5848-dc58-5f9e-9a26-c346452bc4dd
slug: string-date-casting-and-null-functions
title: Strings, dates, CAST, and COALESCE
summary: Scalar SQL functions transform a single row's column values into trimmed or lowercased text,
  formatted dates, converted numeric types, or explicit fallback values.
extractiveSummary: Scalar SQL functions transform a single row's column values into trimmed or lowercased
  text, formatted dates, converted numeric types, or explicit fallback values.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - sql
  - querying-and-filtering-tables
tags:
- computing
- distilled-summary
- quarry-school
- querying-and-filtering-tables
- sql
relationships:
  prerequisites: &id001
  - sql/querying-and-filtering-tables/logical-evaluation-order-and-expressions
  - sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Strings, dates, CAST, and COALESCE

> **Distilled Summary** — Part of [SQL and Relational Databases](https://quarry.school/courses/sql/) → Querying and filtering tables on [Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/string-date-casting-and-null-functions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/string-date-casting-and-null-functions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Scalar SQL functions transform a single row's column values into trimmed or lowercased text, formatted dates, converted numeric types, or explicit fallback values. Functions such as `TRIM`, `LOWER`, `SUBSTR`, `DATE`, and `CAST` normalize input values, while `COALESCE` replaces `NULL` with a fallback and `NULLIF(a, b)` returns `NULL` when its two arguments are equal or returns its first argument `a` unchanged when they differ.

## Core Rule

Normalize strings with `TRIM` and `LOWER`, format dates in ISO-8601 (`YYYY-MM-DD`) so text sorting matches chronological order, convert types explicitly with `CAST(x AS type)`, replace missing values with `COALESCE(x, fallback)`, and guard denominators with `NULLIF(denom, 0)`.

## Key Steps

1. Strip whitespace and unify case with `LOWER(TRIM(col))` before comparing or grouping user-entered text.
2. Extract fixed parts of strings or ISO dates with `SUBSTR(s, start, len)` (1-indexed; `SUBSTRING` in standard SQL) or date helpers such as `STRFTIME('%Y-%m', dt)`.
3. Convert text numbers deliberately with `CAST(col AS INTEGER)` or `CAST(col AS REAL)` before arithmetic.
4. Wrap nullable values in `COALESCE(col, 0)` for defaults and wrap denominators in `NULLIF(denom, 0)` before dividing.

## Watch Out

SQL string positions in `SUBSTR` and `SUBSTRING` start at 1, not 0. Passing `0` as the start index shifts or shortens the slice unexpectedly across engines. Always count the first character as position 1.

## Diagrams

![Flowchart from Raw cell through TRIM/LOWER, CAST type, and COALESCE/NULLIF into Clean value.](./assets/diagrams/string-date-casting-and-null-functions-picture-1.svg)

## Connections

- **Interactive lesson:** [Strings, dates, CAST, and COALESCE on Quarry School](https://quarry.school/courses/sql/querying-and-filtering-tables/string-date-casting-and-null-functions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/sql/querying-and-filtering-tables/string-date-casting-and-null-functions.md)
- **Previous in unit:** [Query evaluation order and expressions](./logical-evaluation-order-and-expressions.md)
- **Builds on:** [NULL logic, ORDER BY, and LIMIT](../../sql/querying-and-filtering-tables/null-logic-sorting-and-limiting-rows.md) — Handling missing NULL values explicitly
